# Photorealistic Sinhala Teacher Lip-Sync Pipeline (Free / Open-Source)

This guide shows how to combine the **SisuLearn 10** Sri Lankan female teacher portrait with `edge-tts` MP3 audio to produce ultra-realistic lip-synced MP4 loops for the floating `Ask Teacher` widget and `AudioHub`.

## 1. Prepare Inputs
1. **Source portrait:** `src/assets/images/sinhala_teacher_portrait_1798524267206.jpg` (front-facing, warm lighting, natural skin tone).
2. **Audio tracks:** Run the free script to generate MP3 files into `public/audio/`:
   ```bash
   pip install edge-tts
   python3 scripts/generate_audio.py
   ```
   - Sinhala lessons use `si-LK-ThiliniNeural` (`rate=-5%`).
   - English bilingual lessons use `en-GB-SoniaNeural` (`rate=-4%`).

## 2. Generate Lip-Sync MP4 (Choose One Free Backend)

### Option A — LivePortrait / MuseTalk (Best Realism, Google Colab T4 Free GPU)
1. Upload the portrait image and `public/audio/ict_binary.mp3` to Colab.
2. Clone **MuseTalk** (`https://github.com/TMElyralab/MuseTalk`) and download its pretrained weights.
3. Run inference to drive lip movements directly from the MP3 waveform:
   ```bash
   python3 -m scripts.inference \
     --inference_config configs/inference/sisulearn.yaml \
     --result_dir public/video/
   ```
4. Export as H.264 MP4 (`720p`, `25fps`, faststart enabled for instant streaming):
   ```bash
   ffmpeg -i raw.mp4 -c:v libx264 -crf 26 -movflags +faststart -c:a aac -b:a 96k public/video/ict_binary.mp4
   ```

### Option B — SadTalker (Fastest One-Click Hugging Face Space / Colab)
1. Open the free **SadTalker** Space on Hugging Face.
2. Upload the portrait and your `edge-tts` MP3.
3. Settings: `preprocess=crop`, `still_mode=True` (gentle natural head nod), `expression_scale=1.0`, `enhancer=gfpgan`.
4. Download the generated `.mp4` and save it under `public/video/` or host it on Firebase Storage / Cloudflare R2.

## 3. Attach to SisuLearn 10
- Click the **Video** icon inside the floating **Ask Teacher** widget to paste any MP4 URL (`https://.../ict_binary.mp4` or `/video/ict_binary.mp4`).
- For dynamic explanations without a pre-rendered MP4, the widget automatically falls back to the portrait + real-time amplitude-reactive canvas waveform & blinking animation synced to the audio stream.

## 4. Keep PWA Size Small
- Do **not** precache large MP4 clips in `globPatterns`; cache only MP3 audio (`public/audio/*.mp3`) and textbook thumbnails offline via Workbox `CacheFirst`.
