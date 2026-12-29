#!/usr/bin/env python3
"""
SisuLearn 10 — PDF-to-Image Asset Extraction Pipeline
Extracts embedded diagrams, maps, charts, flowcharts, and worked-example pages
from all 14 Grade 10 PDFs in `public/pdfs/` into optimized WebP assets inside
`public/images/<subject>/<unit>_<name>.webp`, and writes `src/data/imageManifest.json`.

Usage:
    pip install pymupdf pillow
    python3 scripts/extract_pdf_images.py
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Dict, List, Tuple

try:
    import fitz  # PyMuPDF
except ImportError:
    fitz = None

try:
    from PIL import Image
except ImportError:
    Image = None

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "public" / "pdfs"
OUT_IMG_DIR = ROOT / "public" / "images"
MANIFEST_PATH = ROOT / "src" / "data" / "imageManifest.json"

# All 14 Grade 10 textbooks mapped to subjectId and Sinhala/Bilingual captions
PDF_CATALOG: List[Tuple[str, str, str, int]] = [
    ("Maths Book 1 - Grade 10.pdf", "mathematics", "ගණිතය 1 — රූප සටහන / ආදර්ශ ගැටලුව", 1),
    ("Maths Book 2 - Grade 10.pdf", "mathematics", "ගණිතය 2 — ප්‍රස්තාරය / ජ්‍යාමිතික රූපය", 2),
    ("Science Book 1 - Grade 10.pdf", "science", "විද්‍යාව 1 — විද්‍යාත්මක රූප සටහන", 1),
    ("Science Book 2 - Grade 10.pdf", "science", "විද්‍යාව 2 — පද්ධති / පරීක්ෂණ රූපය", 2),
    ("English Book - Grade 10.pdf", "english", "English Pupil's Book — Visual Context (රූප සටහන)", 1),
    ("English Work Book - Grade 10.pdf", "english", "English Work Book — Activity Visual (අභ්‍යාස රූපය)", 2),
    ("ICT - Grade 10.pdf", "ict", "ICT — ගැලීම් සටහන / තර්ක ද්වාර රූපය", 1),
    ("Sinhala - Grade 10.pdf", "sinhala", "සිංහල — සාහිත්‍ය / ව්‍යාකරණ රූප සටහන", 1),
    ("Buddhism - Grade 10.pdf", "buddhism", "බුද්ධ ධර්මය — ධර්ම / ශාසන ඉතිහාස රූපය", 1),
    ("Geography - Grade 10.pdf", "geography", "භූගෝල විද්‍යාව — සිතියම / භූ රූපය", 1),
    ("Civic - Grade 10.pdf", "civic", "පුරවැසි අධ්‍යාපනය — පාලන / ව්‍යුහ සටහන", 1),
    ("Agriculture - Grade 10.pdf", "agriculture", "කෘෂි විද්‍යාව — පාංශු / බෝග රූප සටහන", 1),
    ("Econ - Grade 10.pdf", "economics", "ආර්ථික විද්‍යාව — ඉල්ලුම / සැපයුම ප්‍රස්තාරය", 1),
    ("Entrepenius - Grade 10.pdf", "entrepreneurship", "ව්‍යවසායකත්වය — ව්‍යාපාර ආකෘති රූපය", 1),
]

MAX_DIM_PX = 1080
WEBP_QUALITY = 76
MIN_IMAGE_BYTES = 8 * 1024  # Skip tiny decorative icons/bullets


def slugify(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", value.lower()).strip("_")


def save_webp(input_bytes: bytes, dest: Path) -> bool:
    if Image is None:
        return False
    from io import BytesIO

    try:
        with Image.open(BytesIO(input_bytes)) as img:
            img = img.convert("RGB")
            img.thumbnail((MAX_DIM_PX, MAX_DIM_PX), Image.Resampling.LANCZOS)
            dest.parent.mkdir(parents=True, exist_ok=True)
            img.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
        return True
    except Exception:
        return False


def extract_from_pdf(
    pdf_path: Path, subject_id: str, base_caption: str, part_no: int
) -> List[Dict]:
    entries: List[Dict] = []
    if fitz is None or not pdf_path.exists():
        return entries

    doc = fitz.open(str(pdf_path))
    seen_xrefs = set()
    extracted_count = 0

    for page_index in range(len(doc)):
        page = doc[page_index]
        page_num = page_index + 1
        unit_no = max(1, (page_num // 14) + 1)
        images = page.get_images(full=True)

        for img_idx, img_info in enumerate(images):
            xref = img_info[0]
            if xref in seen_xrefs:
                continue
            seen_xrefs.add(xref)

            base_img = doc.extract_image(xref)
            img_bytes = base_img.get("image", b"")
            if len(img_bytes) < MIN_IMAGE_BYTES:
                continue

            width = base_img.get("width", 0)
            height = base_img.get("height", 0)
            if width < 180 or height < 120:
                continue

            name = f"u{unit_no:02d}_p{page_num:03d}_{img_idx + 1}.webp"
            out_path = OUT_IMG_DIR / subject_id / name
            if save_webp(img_bytes, out_path):
                extracted_count += 1
                entries.append(
                    {
                        "id": f"{subject_id}_p{part_no}_{page_num}_{img_idx + 1}",
                        "subjectId": subject_id,
                        "unitNo": unit_no,
                        "captionSi": f"{base_caption} (පිටුව {page_num})",
                        "pageNumber": page_num,
                        "sourcePdf": pdf_path.name,
                        "path": f"/images/{subject_id}/{name}",
                        "width": width,
                        "height": height,
                    }
                )

    # Fallback: if a PDF contains vector diagrams only, render key pages every ~20 pages
    if extracted_count == 0 and len(doc) > 0:
        for page_index in range(0, len(doc), max(1, len(doc) // 6)):
            page = doc[page_index]
            page_num = page_index + 1
            unit_no = max(1, (page_num // 14) + 1)
            pix = page.get_pixmap(matrix=fitz.Matrix(1.25, 1.25), alpha=False)
            name = f"u{unit_no:02d}_page_{page_num:03d}.webp"
            out_path = OUT_IMG_DIR / subject_id / name
            if save_webp(pix.tobytes("png"), out_path):
                entries.append(
                    {
                        "id": f"{subject_id}_p{part_no}_page_{page_num}",
                        "subjectId": subject_id,
                        "unitNo": unit_no,
                        "captionSi": f"{base_caption} — පිටු දර්ශනය {page_num}",
                        "pageNumber": page_num,
                        "sourcePdf": pdf_path.name,
                        "path": f"/images/{subject_id}/{name}",
                    }
                )

    doc.close()
    return entries


def main() -> None:
    if fitz is None or Image is None:
        print("Install dependencies first: pip install pymupdf pillow")
        return

    all_entries: List[Dict] = []
    for file_name, subject_id, caption, part_no in PDF_CATALOG:
        pdf_path = PDF_DIR / file_name
        if not pdf_path.exists():
            print(f"[skip] Missing PDF: {pdf_path}")
            continue
        print(f"[scan] {file_name} -> public/images/{subject_id}/")
        all_entries.extend(extract_from_pdf(pdf_path, subject_id, caption, part_no))

    # Preserve existing built-in sample manifest entries when PDFs are not yet copied locally
    existing: Dict = {"schemaVersion": "1.0", "assets": []}
    if MANIFEST_PATH.exists():
        try:
            existing = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass

    if all_entries:
        merged_by_path = {a["path"]: a for a in existing.get("assets", [])}
        for entry in all_entries:
            merged_by_path[entry["path"]] = entry
        payload = {
            "schemaVersion": "1.0",
            "sourceDirectory": "public/pdfs/",
            "outputDirectory": "public/images/",
            "totalAssets": len(merged_by_path),
            "assets": list(merged_by_path.values()),
        }
        MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
        MANIFEST_PATH.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        print(f"[done] Wrote {len(all_entries)} extracted assets -> {MANIFEST_PATH}")
    else:
        print("[info] No PDFs found in public/pdfs/. Existing imageManifest.json kept intact.")


if __name__ == "__main__":
    main()
