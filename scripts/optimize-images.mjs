import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const BRAIN_DIR = 'C:/Users/saras/.gemini/antigravity/brain/c5600697-9094-4f87-bb70-429e089b0a7c';
const OUT_DIR = path.join(process.cwd(), 'public', 'images');

const MAPPING = [
  { src: 'editorial_interior_hero_1796293432873.jpg', dest: 'hero/hero-desktop.webp', width: 1920 },
  { src: 'editorial_travertine_interior_1796293432263.jpg', dest: 'hero/hero-mobile.webp', width: 1080 },
  { src: 'golden_hour_limestone_architecture_1796293435913.jpg', dest: 'hero/philosophy-light.webp', width: 1920 },
  { src: 'travertine_plinth_linen_drapery_1796293440283.jpg', dest: 'hero/contact-stone.webp', width: 1400 },
  { src: 'editorial_interior_hero_1796293432873.jpg', dest: 'og/og-default.webp', width: 1200 },
  { src: 'calm_architecture_studio_workspace_1796293436706.jpg', dest: 'studio/studio-intro.webp', width: 1800 },
  { src: 'gallery_staircase_detail_1796293446391.jpg', dest: 'studio/gallery-01.webp', width: 1000 },
  { src: 'gallery_travertine_basin_1796293455808.jpg', dest: 'studio/gallery-02.webp', width: 1000 },
  { src: 'gallery_tactile_materials_1796293465111.jpg', dest: 'studio/gallery-03.webp', width: 1000 },
  { src: 'travertine_plinth_linen_drapery_1796293440283.jpg', dest: 'studio/gallery-04.webp', width: 1000 },
  { src: 'service_architecture_exterior_1796293463108.jpg', dest: 'services/architectural-design.webp', width: 1200 },
  { src: 'still_residence_living_room_1796293472754.jpg', dest: 'services/interior-design.webp', width: 1200 },
  { src: 'origin_cafe_interior_main_1796293470424.jpg', dest: 'services/commercial-hospitality.webp', width: 1200 },
  { src: 'golden_hour_limestone_architecture_1796293435913.jpg', dest: 'services/spatial-planning.webp', width: 1200 },
  { src: 'courtyard_house_01_exterior_facade_1796293469933.jpg', dest: 'projects/courtyard-house/cover.webp', width: 1400 },
  { src: 'still_residence_living_room_1796293472754.jpg', dest: 'projects/still-residence/cover.webp', width: 1400 },
  { src: 'collective_01_exterior_1796293473643.jpg', dest: 'projects/the-collective/cover.webp', width: 1400 },
  { src: 'earth_horizon_arrival_1796293470763.jpg', dest: 'projects/earth-and-horizon/cover.webp', width: 1400 },
  { src: 'origin_cafe_interior_main_1796293470424.jpg', dest: 'projects/origin-cafe/cover.webp', width: 1400 },
  { src: 'service_architecture_exterior_1796293463108.jpg', dest: 'projects/between-shores/cover.webp', width: 1400 },
  { src: 'tactile_materials_travertine_oak_plaster_1796293467305.jpg', dest: 'journal/natural-materials.webp', width: 1400 },
  { src: 'golden_hour_limestone_architecture_1796293435913.jpg', dest: 'journal/natural-light.webp', width: 1400 },
  { src: 'gallery_staircase_detail_1796293446391.jpg', dest: 'journal/timeless-space.webp', width: 1400 },
  { src: 'courtyard_house_01_exterior_facade_1796293469933.jpg', dest: 'journal/indoor-outdoor.webp', width: 1400 },
  { src: 'calm_architecture_studio_workspace_1796293436706.jpg', dest: 'contact/contact-atelier.webp', width: 1200 },
];

async function run() {
  for (const item of MAPPING) {
    const srcPath = path.join(BRAIN_DIR, item.src);
    const destPath = path.join(OUT_DIR, item.dest);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    await sharp(srcPath)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(destPath);
    console.log(`Optimized -> ${item.dest}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
