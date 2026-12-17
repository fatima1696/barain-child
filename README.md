# Child Emotional Mirroring — Remotion (React + Articulated SVG) + Python Reel (EN + ES)

Built with **Remotion 4 + React/SVG + Python (`edge-tts`, `faster-whisper`, procedural SFX + FFmpeg)**.

## Highlights
- **Full-Body Articulated Lineless SVG Character Rigs (`src/components/Characters.tsx`):** Grounded `<MotherRig />` (standing/kneeling poses, ribbed knit sweater pattern, connected jointed arms), `<ChildRig />` (standing/sitting, animated tears), and `<BabyRig />`. Zero floating waist-up cutouts or severed limbs.
- **Continuous SVG Rooms (`src/components/Environments.tsx`):** Wide sunlit living room, a continuous 2160px two-room cutaway so the camera pans smoothly past the dividing wall from the stress room to the baby's nursery, and a golden-hour park.
- **Reusable Anatomical Assets (`public/assets/`):** High-detail `brain_child.png`, `brain_adult.png`, `brain_sagittal.png`, and `heart_anatomy.png` inside animated Remotion lens cutaways.
- **Script-Aligned Captions (`scripts/extract_captions.py`):** Maps Whisper word timestamps back onto the exact words in `config/scripts.json` so transcription typos never appear.

## Run on GitHub
1. Unzip `child-emotional-mirroring-remotion.zip` and push all files (including `.github/workflows/render.yml`) to GitHub.
2. Go to **Actions → Render Child Emotional Mirroring (Remotion + Python EN/ES) → Run workflow** (`languages: both`).
3. Download **`child-mirroring-remotion-en`** (`output_en.mp4`) and **`child-mirroring-remotion-es`** (`output_es.mp4`) from Artifacts.
