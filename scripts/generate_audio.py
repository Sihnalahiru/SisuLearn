#!/usr/bin/env python3
"""
SisuLearn 10 — 100% Free Native Sinhala & British English Audio Pipeline
Uses Microsoft Edge Neural TTS (`edge-tts`) with zero API keys or billing.

Voices:
  - Non-English subjects & Sinhala teacher: si-LK-ThiliniNeural (rate: -5%)
  - English subject (reading, vocab, pronunciation): en-GB-SoniaNeural (rate: -4%)

Setup:
  pip install edge-tts

Usage:
  python3 scripts/generate_audio.py

Output:
  public/audio/*.mp3 (automatically cached offline by VitePWA Service Worker)
"""

import asyncio
from pathlib import Path

try:
    import edge_tts
except ImportError as exc:
    raise SystemExit(
        "Missing dependency: install with `pip install edge-tts` and re-run."
    ) from exc

OUTPUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio"

VOICE_SINHALA = "si-LK-ThiliniNeural"
VOICE_ENGLISH = "en-GB-SoniaNeural"

AUDIO_TRACKS = [
    {
        "file": "ict_binary.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ආයුබෝවන් පුතේ! මේක සරලව තේරුම් ගන්න. "
            "ද්විමය සංඛ්‍යා (Binary) කියන්නේ බිංදුව සහ එක කියන ඉලක්කම් දෙක විතරක් "
            "පාවිච්චි කරන සංඛ්‍යා පද්ධතියක්. පරිගණකයේ හැම දත්තයක්ම විදුලි සංඥා "
            "විදිහට ON එකයි OFF බිංදුවයි කියලා ගබඩා වෙනවා. "
            "උදාහරණයක් විදිහට දශමය 10 ද්විමයෙන් 1010 ලෙස ලියනවා."
        ),
    },
    {
        "file": "maths_perimeter.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "පුතේ, ඕනෑම ජ්‍යාමිතික රූපයක පරිමිතිය (Perimeter) කියන්නේ "
            "ඒ රූපය වටේ ඇවිදගෙන යන සම්පූර්ණ දුර. "
            "සමචතුරස්‍රයක පැත්තක් සෙන්ටිමීටර් 7ක් නම්, පරිමිතිය 4 ගුණ කිරීම 7 = 28 cm. "
            "විභාගෙදි ඒකකය (cm, m) ලියන්න අමතක කරන්න එපා!"
        ),
    },
    {
        "file": "science_plant_cell.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "පුතේ, ශාක සෛලයක් කියන්නේ පුංචි කර්මාන්තශාලාවක් වගේ. "
            "න්‍යෂ්ටිය (Nucleus) තමයි ප්‍රධාන පාලක මැදිරිය. "
            "හරිතලව (Chloroplast) සූර්යාලෝකයෙන් ආහාර නිපදවනවා. "
            "සෛල බිත්තිය (Cell Wall) සෛලයට ශක්තිය සහ හැඩය ලබා දෙනවා. "
            "මයිටොකොන්ඩ්‍රියාව (Mitochondria) ශක්තිය නිපදවන බලාගාරයයි."
        ),
    },
    {
        "file": "science_digestive.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ආහාර ජීර්ණ පද්ධතියේ මුඛයෙන් පටන් ගන්නා ආහාර ගලනාලය දිගේ ආමාශයට යනවා. "
            "අක්මාව (Liver) පිත නිපදවා මේද ජීර්ණයට උදව් වෙනවා. "
            "පෝෂක අවශෝෂණය වැඩිපුරම සිදුවන්නේ කුඩා අන්ත්‍රයේදී. "
            "ජලය අවශෝෂණය වන්නේ මහා අන්ත්‍රයේදී."
        ),
    },
    {
        "file": "geography_sri_lanka.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ශ්‍රී ලංකාවේ භූ විෂමතාවය ප්‍රධාන කලාප තුනකට බෙදන්න පුළුවන්: "
            "මධ්‍යම කඳුකරය, අතරමැදි උස්බිම් සහ වෙරළබඩ තැනිතලාව. "
            "රටේ දිගම ගඟ වන මහවැලි ගඟ මධ්‍යම කඳුකරයෙන් ආරම්භ වී ත්‍රිකුණාමලය අසලින් මුහුදට වැටෙනවා."
        ),
    },
    {
        "file": "english_reading_unit1.mp3",
        "voice": VOICE_ENGLISH,
        "rate": "-4%",
        "text": (
            "Unit 1: Perseverance. Success in your O-Level examination comes from steady "
            "daily habits. Read carefully to comprehend the main idea, practise consistent "
            "short sessions, and elaborate your answers with clear examples. "
            "Key words: Perseverance. Comprehend. Consistent. Elaborate. Achieve."
        ),
    },
]


NOTE_AUDIO_TRACKS = [
    {
        "file": "notes/note_maths_perimeter.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "පරිමිතිය සහ වෘත්ත චාප දිග. "
            "පුතේ, මේක සරලව තේරුම් ගන්න: ඔබ ක්‍රීඩා පිට්ටනියක වටේ එක වතාවක් ඇවිදලා පටන් ගත්ත තැනටම එනවා කියලා හිතන්න. "
            "ඒ ඇවිදපු සම්පූර්ණ දුර තමයි පරිමිතිය කියන්නේ! "
            "සමචතුරස්‍රයක පරිමිතිය 4 ගුණ කිරීම පැත්තක දිග. ඍජුකෝණාස්‍රයක පරිමිතිය 2 ගුණ කිරීම දිග එකතු කිරීම පළල. "
            "විභාගෙට අර්ධ වෘත්තයේ පරිමිතිය හොයද්දී කෙළින් විෂ්කම්භය එකතු කරන්න අමතක කරන්න එපා!"
        ),
    },
    {
        "file": "notes/note_science_cell.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ශාක සෛලයේ ව්‍යුහය සහ කාර්යයන්. "
            "පුතේ, ශාක සෛලයක් කියන්නේ පුංචි කර්මාන්තශාලාවක් වගේ! "
            "න්‍යෂ්ටිය සෛලයේ පාලක මධ්‍යස්ථානයයි. හරිතලව ප්‍රභාසංශ්ලේෂණය මගින් ආහාර සාදයි. "
            "සෛල බිත්තිය සෛලයට හැඩය සහ ආරක්ෂාව දෙයි. මයිටොකොන්ඩ්‍රියාව ශක්තිය නිපදවයි. "
            "මතක තබා ගැනීමේ රහස: සැ-හැ-ම-නි!"
        ),
    },
    {
        "file": "notes/note_science_digestive.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "මිනිස් ආහාර ජීර්ණ පද්ධතිය. "
            "මුඛයෙන් පිෂ්ටය ජීර්ණය ආරම්භ වේ. ආමාශයේ ප්‍රෝටීන ජීර්ණය ආරම්භ වේ. "
            "අක්මාව නිපදවන පිත මේදය ඉමල්සිකරණය කරයි. "
            "කුඩා අන්ත්‍රයේදී අංගුලිකා හරහා පෝෂක රුධිරයට අවශෝෂණය වේ. "
            "මාර්ගය මතක තබා ගැනීමට: මු-ග-ආ-කු-ම!"
        ),
    },
    {
        "file": "notes/note_ict_binary.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ද්විමය සංඛ්‍යා පද්ධති. "
            "පරිගණකයේ ලයිට් ස්විච් වගේ ON එක සහ OFF බිංදුව කියන ඉලක්කම් දෙක විතරයි ද්විමය පද්ධතියේ තියෙන්නේ. "
            "දශමය සංඛ්‍යාවක් ද්විමයට හරවන්න 2න් නොනැවතී බෙදා, ශේෂය යට ඉඳන් උඩට ලියන්න!"
        ),
    },
    {
        "file": "notes/note_english_tenses.mp3",
        "voice": VOICE_ENGLISH,
        "rate": "-4%",
        "text": (
            "Simple Past versus Present Perfect. "
            "Use Simple Past when the specific time is mentioned, such as yesterday or last year. "
            "Use Present Perfect, have or has plus V3, when the result is important now. "
            "Signal words: already, yet, just, ever, never, since, and for."
        ),
    },
    {
        "file": "notes/note_sinhala_grammar.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "උක්ත-ආඛ්‍යාත සම්බන්ධය. "
            "වාක්‍යයක උක්ත පදය කියන්නේ වාක්‍යයේ නායකයා! "
            "මම නම් මි, අපි නම් මු, එයා නම් යි, එයාලා නම් ති! "
            "උදාහරණයක් විදිහට සිසුහු පාඩම් කරති කියන එක නිවැරදියි."
        ),
    },
    {
        "file": "notes/note_buddhism_thrilakkhana.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ත්‍රිලක්ෂණය සහ පංචශීල ප්‍රතිපදාව. "
            "ලෝකයේ හැම දෙයක්ම වෙනස් වෙනවා. අනිච්ච, දුක්ඛ, අනත්ත යනු ත්‍රිලක්ෂණයයි. "
            "ආර්ය අෂ්ටාංගික මාර්ගය සීල, සමාධි, ප්‍රඥා ලෙස ත්‍රිශික්ෂාවට බෙදේ."
        ),
    },
    {
        "file": "notes/note_geography_sl.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ශ්‍රී ලංකාවේ භූ විෂමතාවය හා ගංගා පද්ධතිය. "
            "ශ්‍රී ලංකාව වෙරළබඩ තැනිතලාව, අතරමැදි උස්බිම් සහ මධ්‍යම කඳුකරය ලෙස කලාප තුනකට බෙදේ. "
            "උසම කන්ද පිදුරුතලාගල මීටර 2,524කි. දිගම ගඟ මහවැලි ගඟ කිලෝමීටර 335කි."
        ),
    },
    {
        "file": "notes/note_civic_democracy.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ප්‍රජාතන්ත්‍රවාදය හා බලතල බෙදීම. "
            "රටක පාලනය සාධාරණ වීමට ආයතන තුනකට බලතල බෙදී ඇත. "
            "ව්‍යවස්ථාදායකය නීති සාදයි, විධායකය ක්‍රියාත්මක කරයි, අධිකරණය යුක්තිය පසිඳලයි."
        ),
    },
    {
        "file": "notes/note_agriculture_soil.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "පාංශු පැතිකඩ සහ NPK ශාක පෝෂක. "
            "බෝග වගාවට වඩාත්ම සරු ස්තරය හියුමස් බහුල මතුපිට පසයි. "
            "N කොළ වර්ධනයට, P මුල් වර්ධනයට, සහ K මල් හා ඵල වර්ධනයට උපකාරී වේ."
        ),
    },
    {
        "file": "notes/note_economics_demand.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "ඉල්ලුම, සැපයුම සහ වෙළඳපොළ සමතුලිතය. "
            "මිල වැඩි වන විට ඉල්ලුම් ප්‍රමාණය අඩු වේ, සැපයුම් ප්‍රමාණය වැඩි වේ. "
            "ඉල්ලුම් සහ සැපයුම් වක්‍ර ඡේදනය වන ලක්ෂ්‍යය සමතුලිත ලක්ෂ්‍යයයි."
        ),
    },
    {
        "file": "notes/note_entrepreneurship_4ps.mp3",
        "voice": VOICE_SINHALA,
        "rate": "-5%",
        "text": (
            "අලෙවිකරණ මිශ්‍රයේ 4Ps සහ ලාභ ගණනය. "
            "4Ps වන්නේ Product භාණ්ඩය, Price මිල, Place ස්ථානය සහ Promotion ප්‍රවර්ධනයයි. "
            "ලාභය සෙවීමට මුළු ආදායමෙන් මුළු පිරිවැය අඩු කරන්න."
        ),
    },
]


async def synthesize_track(track: dict) -> None:
    out_path = OUTPUT_DIR / track["file"]
    out_path.parent.mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(
        text=track["text"],
        voice=track["voice"],
        rate=track["rate"],
    )
    await communicate.save(str(out_path))
    print(f"Generated: {out_path.relative_to(OUTPUT_DIR.parent.parent)}")


async def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    all_tracks = AUDIO_TRACKS + NOTE_AUDIO_TRACKS
    for track in all_tracks:
        await synthesize_track(track)
    print(f"\nDone! {len(all_tracks)} MP3 files saved to {OUTPUT_DIR}")


if __name__ == "__main__":
    asyncio.run(main())
