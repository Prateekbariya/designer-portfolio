# Portfolio Assets Guide

Drop your real portfolio mockups and creatives into the matching folders below:

- `hero/` — Featured showcase preview images for the hero collage (optional)
- `about/` — Designer portrait (`portrait.jpg` / `.webp`, recommended ratio **4:5**)
- `pharmaceutical/` — Medicine cartons, labels, brochures (`ratio 4:3`, e.g. `1200×900px`)
- `nutraceutical/` — Supplement jars, protein tubs, pouches (`ratio 4:5`, e.g. `1000×1250px`)
- `cosmetics/` — Skincare, serum, cream & perfume mockups (`ratio 4:5`, e.g. `1000×1250px`)
- `social-media/` — Posts (`1:1` / `4:5`), Stories (`9:16`), Banners (`16:9`)
- `branding/` — Logos, brand guidelines, print collateral (`ratio 4:3`, e.g. `1200×900px`)

## How to Replace a Placeholder

1. Place your image inside the matching folder (e.g., `src/assets/portfolio/pharmaceutical/ph-01.webp`).
2. Import it at the top of the corresponding data file in `src/data/` (e.g., `src/data/pharmaceutical.ts`):
   ```ts
   import ph01 from '../assets/portfolio/pharmaceutical/ph-01.webp';
   ```
3. Set `imageSrc: ph01` on the project object.

The UI automatically switches from the labeled studio blueprint placeholder to your real high-resolution artwork with lazy loading and smooth hover zoom.
