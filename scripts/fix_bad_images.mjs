import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const manifestPath = 'src/data/imageManifest.json';
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const tmpDir = 'tmp_fix_imgs';
fs.mkdirSync(tmpDir, { recursive: true });

// Suppress pdfjs font/warning noise
const OPS = pdfjsLib.OPS;

function identifyStats(imgPath) {
  try {
    const out = execFileSync('identify', [
      '-format',
      '%w %h %[fx:mean] %[fx:standard_deviation] %[colorspace]',
      imgPath,
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const parts = out.split(/\s+/);
    const w = parseInt(parts[0], 10);
    const h = parseInt(parts[1], 10);
    const mean = parseFloat(parts[2]);
    const std = parseFloat(parts[3]);
    const cs = parts[4] || '';
    const bytes = fs.statSync(imgPath).size;
    return { w, h, mean, std, cs, bytes };
  } catch {
    return null;
  }
}

function savePdfImgToJpg(imgObj, outJpg) {
  const { width, height, data, kind } = imgObj;
  if (!width || !height || !data) return false;
  // Skip tiny icons, headers, thin strips, decorative lines
  if (width < 180 || height < 140) return false;
  const aspect = width / height;
  if (aspect > 4.2 || aspect < 0.24) return false;

  const expected1 = width * height;
  const expected3 = width * height * 3;
  const expected4 = width * height * 4;

  let ppmPath;
  try {
    if (kind === 1 || data.length === expected1) {
      // Grayscale PGM P5
      ppmPath = outJpg.replace(/\.jpg$/, '.pgm');
      const header = Buffer.from(`P5\n${width} ${height}\n255\n`);
      fs.writeFileSync(ppmPath, Buffer.concat([header, Buffer.from(data.buffer, data.byteOffset, expected1)]));
    } else if (kind === 2 || data.length === expected3) {
      // RGB PPM P6
      ppmPath = outJpg.replace(/\.jpg$/, '.ppm');
      const header = Buffer.from(`P6\n${width} ${height}\n255\n`);
      fs.writeFileSync(ppmPath, Buffer.concat([header, Buffer.from(data.buffer, data.byteOffset, expected3)]));
    } else if (kind === 3 || data.length === expected4) {
      // RGBA -> composite onto white background as RGB PPM P6
      ppmPath = outJpg.replace(/\.jpg$/, '.ppm');
      const rgb = Buffer.allocUnsafe(expected3);
      for (let i = 0, j = 0; i < expected4; i += 4, j += 3) {
        const a = data[i + 3] / 255;
        rgb[j] = Math.round(data[i] * a + 255 * (1 - a));
        rgb[j + 1] = Math.round(data[i + 1] * a + 255 * (1 - a));
        rgb[j + 2] = Math.round(data[i + 2] * a + 255 * (1 - a));
      }
      const header = Buffer.from(`P6\n${width} ${height}\n255\n`);
      fs.writeFileSync(ppmPath, Buffer.concat([header, rgb]));
    } else {
      return false;
    }

    execFileSync('convert', [
      ppmPath,
      '-colorspace', 'sRGB',
      '-resize', '960x960>',
      '-quality', '88',
      outJpg,
    ], { stdio: 'ignore' });
    return fs.existsSync(outJpg);
  } catch {
    return false;
  } finally {
    if (ppmPath && fs.existsSync(ppmPath)) {
      fs.unlinkSync(ppmPath);
    }
  }
}

async function getBestImageFromPage(doc, pdfPageNo, unitTag) {
  const page = await doc.getPage(pdfPageNo);
  const opList = await page.getOperatorList();
  const candidates = [];

  for (let i = 0; i < opList.fnArray.length; i++) {
    const fn = opList.fnArray[i];
    if (fn === OPS.paintImageXObject || fn === OPS.paintImageXObjectRepeat || fn === OPS.paintInlineImageXObject) {
      const arg = opList.argsArray[i][0];
      let imgObj = null;
      if (fn === OPS.paintInlineImageXObject) {
        imgObj = arg;
      } else if (typeof arg === 'string') {
        try {
          if (arg.startsWith('g_')) {
            imgObj = await new Promise((res) => {
              let done = false;
              const t = setTimeout(() => { if (!done) { done = true; res(null); } }, 500);
              page.commonObjs.get(arg, (o) => { if (!done) { done = true; clearTimeout(t); res(o); } });
            });
          } else {
            imgObj = await new Promise((res) => {
              let done = false;
              const t = setTimeout(() => { if (!done) { done = true; res(null); } }, 500);
              page.objs.get(arg, (o) => { if (!done) { done = true; clearTimeout(t); res(o); } });
            });
          }
        } catch {
          imgObj = null;
        }
      }
      if (!imgObj || !imgObj.width || !imgObj.height) continue;
      // Avoid duplicates by size+name
      candidates.push({ name: typeof arg === 'string' ? arg : `inline_${i}`, imgObj, area: imgObj.width * imgObj.height });
    }
  }

  // Sort largest area first
  candidates.sort((a, b) => b.area - a.area);

  const good = [];
  for (let c = 0; c < Math.min(candidates.length, 6); c++) {
    const cand = candidates[c];
    const tmpJpg = path.join(tmpDir, `${unitTag}_p${pdfPageNo}_${c}.jpg`);
    if (!savePdfImgToJpg(cand.imgObj, tmpJpg)) continue;
    const stats = identifyStats(tmpJpg);
    if (!stats) {
      fs.unlinkSync(tmpJpg);
      continue;
    }
    const { mean, std, bytes, w, h } = stats;
    // Reject near-black, near-white, flat decorative boxes, tiny compressed blobs
    if (mean >= 0.15 && mean <= 0.96 && std >= 0.10 && bytes >= 8000 && w >= 180 && h >= 140) {
      good.push({ tmpJpg, pdfPageNo, stats, score: std * Math.sqrt(Math.min(cand.area, 900000)) });
    } else {
      fs.unlinkSync(tmpJpg);
    }
  }
  page.cleanup();
  good.sort((a, b) => b.score - a.score);
  return good[0] || null;
}

async function processSubject(subjectId, targetUnits, preferPages = {}) {
  const book = Object.values(manifest.pdfBooks).find((b) => b.subjectId === subjectId);
  const absPdf = path.join('public', book.pdfPath.replace(/^\//, ''));
  const subjAssets = manifest.assets.filter((a) => a.subjectId === subjectId).sort((a, b) => a.pdfPage - b.pdfPage);

  const rawData = new Uint8Array(fs.readFileSync(absPdf));
  const loadingTask = pdfjsLib.getDocument({ data: rawData, verbosity: 0, useSystemFonts: true });
  const doc = await loadingTask.promise;
  console.log(`\n=== ${subjectId} (${book.totalPdfPages} pages, offset=${book.offset}) ===`);

  const results = [];

  for (let idx = 0; idx < subjAssets.length; idx++) {
    const asset = subjAssets[idx];
    if (!targetUnits.includes(asset.unitId)) continue;

    const startP = asset.pdfPage;
    const nextAsset = subjAssets[idx + 1];
    const endP = nextAsset ? nextAsset.pdfPage - 1 : Math.min(book.totalPdfPages - 2, asset.pdfPage + 12);

    // Search preferred pages first, then full unit page range
    const preferred = preferPages[asset.unitId] || [];
    const pagesToTry = [...new Set([
      ...preferred,
      ...Array.from({ length: Math.max(1, endP - startP + 1) }, (_, k) => startP + k),
    ])].filter((p) => p >= 1 && p <= doc.numPages);

    let best = null;
    for (const p of pagesToTry) {
      const hit = await getBestImageFromPage(doc, p, asset.unitId);
      if (hit) {
        best = hit;
        // If hit is a preferred page or strong real photo/diagram, stop early
        if (preferred.includes(p) || (hit.stats.std >= 0.16 && hit.stats.bytes >= 15000)) {
          break;
        }
      }
    }

    if (best) {
      const outRel = `/images/${subjectId}/${asset.unitId}_p${best.pdfPageNo}.jpg`;
      const outAbs = path.join('public', outRel.replace(/^\//, ''));
      // If old path differs and exists, remove old jpg (never touch .webp)
      if (asset.path !== outRel && asset.path.endsWith('.jpg')) {
        const oldAbs = path.join('public', asset.path.replace(/^\//, ''));
        if (fs.existsSync(oldAbs)) fs.unlinkSync(oldAbs);
      }
      fs.copyFileSync(best.tmpJpg, outAbs);
      const printedPage = best.pdfPageNo - book.offset;
      console.log(`  ✅ ${asset.unitId} -> p.${printedPage} (pdf:${best.pdfPageNo}) ${best.stats.w}x${best.stats.h} mean=${best.stats.mean.toFixed(2)} std=${best.stats.std.toFixed(2)} ${best.stats.bytes}B -> ${outRel}`);
      results.push({ unitId: asset.unitId, status: 'extracted', path: outRel, pdfPage: best.pdfPageNo, pageNumber: printedPage, range: `${startP}-${endP}` });
    } else {
      console.log(`  ❌ ${asset.unitId} (range pdf:${startP}-${endP}) -> NO valid XObject found (needs generate_image)`);
      results.push({ unitId: asset.unitId, status: 'missing', range: `${startP}-${endP}` });
    }
  }

  await loadingTask.destroy();
  return results;
}

async function main() {
  const ecoTargets = [
    'eco_t1_2', 'eco_t1_3', 'eco_t1_4',
    'eco_t2_1', 'eco_t2_2', 'eco_t2_4',
    'eco_t3_1', 'eco_t3_2', 'eco_t3_4',
  ];
  const sinTargets = [
    'sin_t1_1', 'sin_t1_2', 'sin_t1_4', 'sin_t1_5', 'sin_t1_6',
    'sin_t2_3', 'sin_t2_4', 'sin_t2_5', 'sin_t2_6', 'sin_t2_7', 'sin_t2_8',
    'sin_t3_1', 'sin_t3_2', 'sin_t3_3', 'sin_t3_4', 'sin_t3_6', 'sin_t3_7',
  ];

  const ecoRes = await processSubject('economics', ecoTargets);
  const sinRes = await processSubject('sinhala', sinTargets, {
    sin_t1_2: [22],
    sin_t1_4: [33, 34, 36],
    sin_t1_5: [42],
    sin_t1_6: [48],
    sin_t2_3: [92, 93, 94, 95, 96],
    sin_t2_4: [106],
    sin_t2_5: [107],
    sin_t2_6: [113, 123, 131, 132],
    sin_t2_8: [146, 147, 148],
    sin_t3_1: [162],
    sin_t3_2: [172],
    sin_t3_3: [182],
    sin_t3_4: [193, 194, 195],
    sin_t3_6: [208, 210, 211],
  });

  // Clean temp dir
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.writeFileSync('tmp_fix_results.json', JSON.stringify({ ecoRes, sinRes }, null, 2));
  console.log('\nSaved results to tmp_fix_results.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
