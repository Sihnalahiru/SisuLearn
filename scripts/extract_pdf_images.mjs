import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const ROOT = process.cwd();
const PDF_DIR = path.join(ROOT, 'public/assets/aistudio');
const OUT_DIR = path.join(ROOT, 'public/images');
const MANIFEST_PATH = path.join(ROOT, 'src/data/imageManifest.json');

const PDF_BOOKS = {
  agriculture_1: {
    subjectId: 'agriculture',
    file: 'Agriculture_-_Grade_10_fbea2cb8.pdf',
    offset: 8,
    totalPdfPages: 198,
    printedMax: 190,
    method: 'gs',
  },
  buddhism_1: {
    subjectId: 'buddhism',
    file: 'Buddhism_-_Grade_10_da2dfb1e.pdf',
    offset: 10,
    totalPdfPages: 144,
    printedMax: 134,
    method: 'gs',
  },
  civic_1: {
    subjectId: 'civic',
    file: 'Civic_-_Grade_10_6bd55acc.pdf',
    offset: 7,
    totalPdfPages: 115,
    printedMax: 108,
    method: 'gs',
  },
  economics_1: {
    subjectId: 'economics',
    file: 'Econ_-_Grade_10_ac7c4d9e.pdf',
    offset: 10,
    totalPdfPages: 188,
    printedMax: 178,
    method: 'pdfjs',
  },
  english_1: {
    subjectId: 'english',
    file: 'English_Book_-_Grade_10_72d8a069.pdf',
    offset: 0,
    totalPdfPages: 148,
    printedMax: 148,
    method: 'gs',
  },
  english_wb: {
    subjectId: 'english',
    file: 'English_Work_Book_-_Grade_10_1766cb7a.pdf',
    offset: 10,
    totalPdfPages: 88,
    printedMax: 77,
    method: 'gs',
  },
  entrepreneurship_1: {
    subjectId: 'entrepreneurship',
    file: 'Entrepenius_-_Grade_10_3871ed90.pdf',
    offset: 10,
    totalPdfPages: 118,
    printedMax: 108,
    method: 'pdfjs',
  },
  geography_1: {
    subjectId: 'geography',
    file: 'Geography_-_Grade_10_8855e678.pdf',
    offset: 10,
    totalPdfPages: 168,
    printedMax: 157,
    method: 'gs',
  },
  ict_1: {
    subjectId: 'ict',
    file: 'ICT_-_Grade_10_1819c08d.pdf',
    offset: 10,
    totalPdfPages: 316,
    printedMax: 304,
    method: 'pdfjs',
  },
  mathematics_1: {
    subjectId: 'mathematics',
    file: 'Maths_Book_1_-_Grade_10_5d9ce2b4.pdf',
    offset: 10,
    totalPdfPages: 200,
    printedMax: 188,
    method: 'gs',
  },
  mathematics_2: {
    subjectId: 'mathematics',
    file: 'Maths_Book_2_-_Grade_10_ba0b1885.pdf',
    offset: 8,
    totalPdfPages: 214,
    printedMax: 205,
    method: 'gs',
  },
  science_1: {
    subjectId: 'science',
    file: 'Science_Book_1_-_Grade_10_8f069628.pdf',
    offset: 12,
    totalPdfPages: 220,
    printedMax: 208,
    method: 'gs',
  },
  science_2: {
    subjectId: 'science',
    file: 'Science_Book_2_-_Grade_10_912bc111.pdf',
    offset: 10,
    totalPdfPages: 204,
    printedMax: 194,
    method: 'gs',
  },
  sinhala_1: {
    subjectId: 'sinhala',
    file: 'Sinhala_-_Grade_10_f314bd18.pdf',
    offset: 10,
    totalPdfPages: 224,
    printedMax: 213,
    method: 'gs',
  },
};

// Visually verified best diagram/visual PDF pages per unit for English, Buddhism, Sinhala
const CURATED_PDF_PAGES = {
  // English Book (offset +0)
  eng_t1_1: 3, eng_t1_2: 14, eng_t1_3: 22, eng_t1_4: 36, eng_t1_5: 44,
  eng_t2_1: 52, eng_t2_2: 66, eng_t2_3: 82, eng_t2_4: 91, eng_t2_5: 104,
  eng_t3_1: 115, eng_t3_2: 123, eng_t3_3: 128, eng_t3_4: 144,
  // Buddhism (offset +10)
  bud_t1_1: 14, bud_t1_2: 18, bud_t1_3: 27, bud_t1_4: 35, bud_t1_5: 39, bud_t1_6: 45, bud_t1_7: 51, bud_t1_8: 59,
  bud_t2_1: 60, bud_t2_2: 68, bud_t2_3: 74, bud_t2_4: 78, bud_t2_5: 86, bud_t2_6: 90, bud_t2_7: 93, bud_t2_8: 101,
  bud_t3_1: 107, bud_t3_2: 111, bud_t3_3: 117, bud_t3_4: 119, bud_t3_5: 128, bud_t3_6: 135, bud_t3_7: 144,
  // Sinhala (offset +10)
  sin_t1_1: 11, sin_t1_2: 22, sin_t1_3: 32, sin_t1_4: 33, sin_t1_5: 42, sin_t1_6: 48, sin_t1_7: 54, sin_t1_8: 62,
  sin_t2_1: 71, sin_t2_2: 84, sin_t2_3: 92, sin_t2_4: 106, sin_t2_5: 107, sin_t2_6: 123, sin_t2_7: 144, sin_t2_8: 152,
  sin_t3_1: 162, sin_t3_2: 172, sin_t3_3: 182, sin_t3_4: 193, sin_t3_5: 200, sin_t3_6: 208, sin_t3_7: 220,
};

async function loadUnitsBySubject() {
  const mod = await import(path.join(ROOT, 'src/data/syllabusTargets.js'));
  const subjectsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/subjects.json'), 'utf8'));
  const subjectIds = subjectsData.subjects.map((s) => s.id);
  const allUnits = [];

  for (const subjectId of subjectIds) {
    const flat = mod.getFlatUnitsForSubject(subjectId);
    let bookIdx = 1;
    let prevPage = 0;

    // Assign bookIdx by detecting printed page reset (e.g. math_t2_7, sci_t2_6)
    const withBook = flat.map((u, idx) => {
      if (idx > 0 && u.page < prevPage) {
        bookIdx = 2;
      }
      prevPage = u.page;
      const bookKey =
        subjectId === 'mathematics'
          ? bookIdx === 1 ? 'mathematics_1' : 'mathematics_2'
          : subjectId === 'science'
          ? bookIdx === 1 ? 'science_1' : 'science_2'
          : `${subjectId}_1`;
      return { ...u, subjectId, bookKey, unitNo: idx + 1 };
    });

    // Compute exact end printed page within each book
    for (let i = 0; i < withBook.length; i++) {
      const curr = withBook[i];
      const book = PDF_BOOKS[curr.bookKey];
      const next = withBook[i + 1];
      const endPrinted =
        next && next.bookKey === curr.bookKey ? Math.max(curr.page, next.page - 1) : book.printedMax;
      curr.startPrinted = curr.page;
      curr.endPrinted = endPrinted;
      curr.startPdfPage = Math.max(1, Math.min(book.totalPdfPages, curr.startPrinted + book.offset));
      curr.endPdfPage = Math.max(curr.startPdfPage, Math.min(book.totalPdfPages, curr.endPrinted + book.offset));
      allUnits.push(curr);
    }
  }
  return allUnits;
}

function renderGsPage(pdfPath, pdfPage, outJpg) {
  execFileSync(
    'gs',
    [
      '-q',
      '-sDEVICE=jpeg',
      '-dJPEGQ=80',
      '-r105',
      '-dSAFER',
      '-dBATCH',
      '-dNOPAUSE',
      `-dFirstPage=${pdfPage}`,
      `-dLastPage=${pdfPage}`,
      `-sOutputFile=${outJpg}`,
      pdfPath,
    ],
    { stdio: 'pipe', timeout: 30000 }
  );
  return fs.existsSync(outJpg) ? fs.statSync(outJpg).size : 0;
}

function resizeWithConvert(srcPath, destPath) {
  const res = spawnSync(
    'convert',
    [srcPath, '-resize', '1100x1100>', '-quality', '82', '-strip', destPath],
    { stdio: 'pipe', timeout: 20000 }
  );
  return res.status === 0 && fs.existsSync(destPath);
}

function writeRawImageWithConvert(rawBuf, width, height, kind, destPath) {
  // pdfjs ImageKind: 1=GRAYSCALE_1BPP (or gray), 2=RGB_24BPP, 3=RGBA_32BPP
  const expectedRgb = width * height * 3;
  const expectedRgba = width * height * 4;
  const expectedGray = width * height;

  let args;
  let buf = Buffer.from(rawBuf.buffer, rawBuf.byteOffset, rawBuf.byteLength);

  if (kind === 3 && buf.length === expectedRgba) {
    args = ['-size', `${width}x${height}`, '-depth', '8', 'rgba:-', '-background', 'white', '-alpha', 'remove', '-alpha', 'off', '-resize', '1100x1100>', '-quality', '84', '-strip', destPath];
  } else if (kind === 2 && buf.length === expectedRgb) {
    args = ['-size', `${width}x${height}`, '-depth', '8', 'rgb:-', '-resize', '1100x1100>', '-quality', '84', '-strip', destPath];
  } else if (kind === 1 && buf.length === expectedGray) {
    args = ['-size', `${width}x${height}`, '-depth', '8', 'gray:-', '-resize', '1100x1100>', '-quality', '84', '-strip', destPath];
  } else if (buf.length === expectedRgba) {
    args = ['-size', `${width}x${height}`, '-depth', '8', 'rgba:-', '-background', 'white', '-alpha', 'remove', '-alpha', 'off', '-resize', '1100x1100>', '-quality', '84', '-strip', destPath];
  } else if (buf.length === expectedRgb) {
    args = ['-size', `${width}x${height}`, '-depth', '8', 'rgb:-', '-resize', '1100x1100>', '-quality', '84', '-strip', destPath];
  } else {
    return false;
  }

  const res = spawnSync('convert', args, { input: buf, stdio: ['pipe', 'pipe', 'pipe'], timeout: 25000 });
  return res.status === 0 && fs.existsSync(destPath) && fs.statSync(destPath).size > 4000;
}

function getObjSafe(store, name) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, 1500);
    try {
      store.get(name, (val) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(val || null);
        }
      });
    } catch {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve(null);
      }
    }
  });
}

async function extractPdfjsImagesForBook(bookKey, units) {
  const book = PDF_BOOKS[bookKey];
  const pdfPath = path.join(PDF_DIR, book.file);
  const rawData = new Uint8Array(fs.readFileSync(pdfPath));
  const loadingTask = pdfjs.getDocument({ data: rawData, verbosity: 0 });
  const doc = await loadingTask.promise;
  const OPS = pdfjs.OPS;

  const usedHashes = new Set();
  const usedPages = new Set();
  const results = [];

  const subjDir = path.join(OUT_DIR, book.subjectId);
  fs.mkdirSync(subjDir, { recursive: true });

  for (const unit of units) {
    let candidates = [];
    // Scan pages in unit range (up to first 14 pages to keep fast, then expand if nothing found)
    const maxScan = Math.min(unit.endPdfPage, unit.startPdfPage + 18);
    const scanRanges = [[unit.startPdfPage, maxScan]];
    if (maxScan < unit.endPdfPage) {
      scanRanges.push([maxScan + 1, unit.endPdfPage]);
    }

    for (const [rStart, rEnd] of scanRanges) {
      if (candidates.some((c) => c.area >= 90000 && !usedHashes.has(c.hash))) break;
      for (let p = rStart; p <= rEnd; p++) {
        if (usedPages.has(p)) continue;
        let page;
        try {
          page = await doc.getPage(p);
          const opList = await page.getOperatorList();
          for (let i = 0; i < opList.fnArray.length; i++) {
            const fn = opList.fnArray[i];
            if (fn !== OPS.paintImageXObject && fn !== OPS.paintInlineImageXObject) continue;
            const arg = opList.argsArray[i]?.[0];
            if (!arg) continue;
            let imgObj = null;
            if (typeof arg === 'string') {
              imgObj = await getObjSafe(page.objs, arg);
              if (!imgObj) imgObj = await getObjSafe(page.commonObjs, arg);
            } else if (typeof arg === 'object' && arg.data) {
              imgObj = arg;
            }
            if (!imgObj || !imgObj.data || !imgObj.width || !imgObj.height) continue;
            const { width: w, height: h, data, kind } = imgObj;
            const area = w * h;
            // Filter out tiny icons, banners, decorative strips
            if (w < 180 || h < 110 || area < 35000) continue;
            const aspect = w / h;
            if (aspect > 4.2 || aspect < 0.28) continue;

            const bufSlice = Buffer.from(data.buffer, data.byteOffset, Math.min(data.byteLength, 200000));
            const hash = crypto.createHash('sha1').update(`${w}x${h}:`).update(bufSlice).digest('hex');
            if (usedHashes.has(hash)) continue;

            // Skip mostly solid/empty white images by sampling
            let nonWhite = 0;
            const step = Math.max(4, Math.floor(bufSlice.length / 800));
            let samples = 0;
            for (let k = 0; k < bufSlice.length - 3; k += step) {
              samples++;
              if (bufSlice[k] < 245 || bufSlice[k + 1] < 245 || bufSlice[k + 2] < 245) nonWhite++;
            }
            if (samples > 0 && nonWhite / samples < 0.08) continue;

            candidates.push({ pdfPage: p, width: w, height: h, area, kind: kind || 2, data: Buffer.from(data.buffer, data.byteOffset, data.byteLength), hash });
          }
        } catch {
          // continue scanning
        } finally {
          try { page?.cleanup(); } catch {}
        }
      }
    }

    // Also allow relaxed threshold if strictly empty
    candidates.sort((a, b) => {
      // Slightly prefer diagram/medium-large aspect ratios and avoid full-page backgrounds
      const aScore = a.area * (a.width >= 300 && a.height >= 200 ? 1.25 : 1);
      const bScore = b.area * (b.width >= 300 && b.height >= 200 ? 1.25 : 1);
      return bScore - aScore;
    });

    let saved = null;
    for (const c of candidates) {
      if (usedHashes.has(c.hash)) continue;
      const filename = `${unit.id}_p${c.pdfPage}.jpg`;
      const destPath = path.join(subjDir, filename);
      if (writeRawImageWithConvert(c.data, c.width, c.height, c.kind, destPath)) {
        usedHashes.add(c.hash);
        usedPages.add(c.pdfPage);
        saved = { pdfPage: c.pdfPage, filename, size: fs.statSync(destPath).size, width: c.width, height: c.height };
        break;
      }
    }

    // Fallback: if no unique XObject found, allow reusing a different page's largest XObject not used by this unit
    if (!saved) {
      console.warn(`WARN: No unique pdfjs XObject found for ${unit.id} (${unit.startPdfPage}..${unit.endPdfPage}), scanning relaxed`);
      for (let p = unit.startPdfPage; p <= unit.endPdfPage; p++) {
        let page;
        try {
          page = await doc.getPage(p);
          const opList = await page.getOperatorList();
          for (let i = 0; i < opList.fnArray.length; i++) {
            if (opList.fnArray[i] !== OPS.paintImageXObject && opList.fnArray[i] !== OPS.paintInlineImageXObject) continue;
            const arg = opList.argsArray[i]?.[0];
            if (!arg) continue;
            let imgObj = typeof arg === 'string' ? (await getObjSafe(page.objs, arg)) || (await getObjSafe(page.commonObjs, arg)) : arg;
            if (!imgObj || !imgObj.data || !imgObj.width || !imgObj.height) continue;
            if (imgObj.width < 120 || imgObj.height < 80) continue;
            const filename = `${unit.id}_p${p}.jpg`;
            const destPath = path.join(subjDir, filename);
            if (writeRawImageWithConvert(Buffer.from(imgObj.data.buffer, imgObj.data.byteOffset, imgObj.data.byteLength), imgObj.width, imgObj.height, imgObj.kind || 2, destPath)) {
              saved = { pdfPage: p, filename, size: fs.statSync(destPath).size, width: imgObj.width, height: imgObj.height };
              break;
            }
          }
          if (saved) break;
        } catch {} finally {
          try { page?.cleanup(); } catch {}
        }
      }
    }

    if (!saved) {
      throw new Error(`Failed to extract any image for ${unit.id} from ${book.file}`);
    }

    results.push({
      id: `img_${unit.id}`,
      subjectId: unit.subjectId,
      unitId: unit.id,
      unitNo: unit.unitNo,
      titleSi: unit.titleSi || unit.title || `ඒකකය ${unit.unitNo}`,
      captionSi: `${unit.titleSi || unit.title || `ඒකකය ${unit.unitNo}`} — පෙළපොතේ රූප සටහන (පිටුව ${Math.max(1, saved.pdfPage - book.offset)})`,
      pageNumber: Math.max(1, saved.pdfPage - book.offset),
      pdfPage: saved.pdfPage,
      sourcePdf: `/assets/aistudio/${book.file}`,
      path: `/images/${book.subjectId}/${saved.filename}`,
      bytes: saved.size,
    });
  }

  await loadingTask.destroy();
  return results;
}

async function extractGsImagesForBook(bookKey, units, tmpDir) {
  const book = PDF_BOOKS[bookKey];
  const pdfPath = path.join(PDF_DIR, book.file);
  const subjDir = path.join(OUT_DIR, book.subjectId);
  fs.mkdirSync(subjDir, { recursive: true });

  const usedPages = new Set();
  const results = [];

  for (const unit of units) {
    const curated = CURATED_PDF_PAGES[unit.id];
    let bestPage = null;
    let bestTmp = null;
    let bestSize = 0;

    if (curated && curated >= 1 && curated <= book.totalPdfPages && !usedPages.has(curated)) {
      const tmp = path.join(tmpDir, `${unit.id}_p${curated}.jpg`);
      const sz = renderGsPage(pdfPath, curated, tmp);
      if (sz > 5000) {
        bestPage = curated;
        bestTmp = tmp;
        bestSize = sz;
      }
    }

    if (!bestPage) {
      // Sample up to 4 candidate pages inside unit range and pick the richest (largest JPEG)
      const candidates = [];
      for (let off = 0; off <= 5; off++) {
        const p = unit.startPdfPage + off;
        if (p <= unit.endPdfPage && !usedPages.has(p)) {
          candidates.push(p);
          if (candidates.length >= 4) break;
        }
      }
      if (candidates.length === 0) {
        for (let p = unit.startPdfPage; p <= unit.endPdfPage; p++) {
          if (!usedPages.has(p)) {
            candidates.push(p);
            break;
          }
        }
      }
      if (candidates.length === 0) candidates.push(unit.startPdfPage);

      // Prefer non-opener pages slightly (off >= 1 often has labeled diagrams/tables) unless opener is much richer
      for (const p of candidates) {
        const tmp = path.join(tmpDir, `${unit.id}_p${p}.jpg`);
        const sz = renderGsPage(pdfPath, p, tmp);
        if (sz > bestSize) {
          bestSize = sz;
          bestPage = p;
          bestTmp = tmp;
        }
      }
    }

    if (!bestPage || !bestTmp || bestSize < 4000) {
      throw new Error(`GS render failed for ${unit.id} (p${unit.startPdfPage}..${unit.endPdfPage})`);
    }

    usedPages.add(bestPage);
    const filename = `${unit.id}_p${bestPage}.jpg`;
    const destPath = path.join(subjDir, filename);
    if (!resizeWithConvert(bestTmp, destPath)) {
      fs.copyFileSync(bestTmp, destPath);
    }

    const finalSize = fs.statSync(destPath).size;
    results.push({
      id: `img_${unit.id}`,
      subjectId: unit.subjectId,
      unitId: unit.id,
      unitNo: unit.unitNo,
      titleSi: unit.titleSi || unit.title || `ඒකකය ${unit.unitNo}`,
      captionSi:
        unit.subjectId === 'english'
          ? `${unit.title || unit.titleSi} — Textbook Page ${Math.max(1, bestPage - book.offset)}`
          : `${unit.titleSi || unit.title || `ඒකකය ${unit.unitNo}`} — පෙළපොතේ පිටුව ${Math.max(1, bestPage - book.offset)}`,
      pageNumber: Math.max(1, bestPage - book.offset),
      pdfPage: bestPage,
      sourcePdf: `/assets/aistudio/${book.file}`,
      path: `/images/${book.subjectId}/${filename}`,
      bytes: finalSize,
    });
  }

  return results;
}

async function main() {
  const tmpDir = path.join(ROOT, 'tmp_pdf_extract');
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  // Clean old extracted .jpg files only (keep the 9 original .webp assets for InteractiveHotspotViewer!)
  for (const subj of fs.readdirSync(OUT_DIR)) {
    const dir = path.join(OUT_DIR, subj);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png')) {
        fs.unlinkSync(path.join(dir, f));
      }
    }
  }

  const allUnits = await loadUnitsBySubject();
  console.log(`Loaded ${allUnits.length} units across subjects.`);

  const byBook = new Map();
  for (const u of allUnits) {
    if (!byBook.has(u.bookKey)) byBook.set(u.bookKey, []);
    byBook.get(u.bookKey).push(u);
  }

  const allAssets = [];
  for (const [bookKey, units] of byBook.entries()) {
    const book = PDF_BOOKS[bookKey];
    const t0 = Date.now();
    process.stdout.write(`Extracting ${bookKey} (${units.length} units, ${book.method})... `);
    const extracted =
      book.method === 'pdfjs'
        ? await extractPdfjsImagesForBook(bookKey, units)
        : await extractGsImagesForBook(bookKey, units, tmpDir);
    allAssets.push(...extracted);
    const minBytes = Math.min(...extracted.map((x) => x.bytes));
    console.log(`done in ${((Date.now() - t0) / 1000).toFixed(1)}s (min=${(minBytes / 1024).toFixed(1)}KB)`);
  }

  // Sort assets matching syllabus order
  const orderMap = new Map(allUnits.map((u, idx) => [u.id, idx]));
  allAssets.sort((a, b) => (orderMap.get(a.unitId) ?? 0) - (orderMap.get(b.unitId) ?? 0));

  const cleanAssets = allAssets.map(({ bytes, ...rest }) => rest);

  // Build pdfBooks metadata for exact Book I / Book II mapping in UI
  const pdfBooksMeta = Object.fromEntries(
    Object.entries(PDF_BOOKS).map(([key, b]) => [
      key,
      {
        subjectId: b.subjectId,
        pdfPath: `/assets/aistudio/${b.file}`,
        offset: b.offset,
        totalPdfPages: b.totalPdfPages,
        printedMax: b.printedMax,
      },
    ])
  );

  const manifest = {
    schemaVersion: '2.0',
    sourceDirectory: '/assets/aistudio/',
    outputDirectory: 'public/images/',
    totalAssets: cleanAssets.length,
    pdfBooks: pdfBooksMeta,
    assets: cleanAssets,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  fs.rmSync(tmpDir, { recursive: true, force: true });

  // Sanity verify unique paths & file sizes
  const pathSet = new Set(cleanAssets.map((a) => a.path));
  const unitSet = new Set(cleanAssets.map((a) => a.unitId));
  let missing = 0;
  let small = 0;
  for (const a of cleanAssets) {
    const abs = path.join(ROOT, 'public', a.path.replace(/^\//, ''));
    if (!fs.existsSync(abs)) missing++;
    else if (fs.statSync(abs).size < 4000) small++;
  }
  console.log(`\nManifest written: ${cleanAssets.length} assets, ${unitSet.size} unique units, ${pathSet.size} unique paths, missing=${missing}, small(<4KB)=${small}`);
  if (missing > 0 || pathSet.size !== cleanAssets.length || unitSet.size !== cleanAssets.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
