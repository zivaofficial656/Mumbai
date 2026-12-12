const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'data', 'imageManifest.ts');
const PREVIEW_OUTPUT_FILE = path.join(__dirname, '..', 'src', 'data', 'galleryPreview.ts');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);

function naturalSort(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

function cleanTitle(filename) {
  const ext = path.extname(filename);
  const base = path.basename(filename, ext);
  
  if (base.toLowerCase().includes('logo')) {
    return 'Love Signature Logo';
  }

  if (base.toLowerCase().includes('ravina')) {
    return 'Luxury Companion Portrait - Ravina';
  }

  if (base.toLowerCase().includes('kolkata')) {
    return 'High-Society Evening Portrait';
  }
  
  // Clean s1, s2, s63...
  const match = base.match(/^s(\d+)$/i);
  if (match) {
    return `Editorial Portrait No. ${match[1]}`;
  }
  
  // Format hyphenated or underscored names
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const SEO_IMAGE_METADATA = {
  'mumbai-companion-royal-blue-polka-dot-portrait.webp': {
    title: 'Royal Blue Polka-Dot Evening Portrait',
    alt: 'Mumbai companion portrait in royal blue polka-dot attire with delicate gold pendant for fine dining and evening introductions',
    category: 'portraits',
  },
  'mumbai-companion-evening-lounge-portrait.webp': {
    title: 'Bandra Evening Lounge Portrait',
    alt: 'Mumbai evening lounge companion in royal blue polka-dot dress for refined cocktail and dinner conversation',
    category: 'editorial',
  },
  'mumbai-companion-boutique-lounge-casual.webp': {
    title: 'Boutique Lounge & Cafe Portrait',
    alt: 'Mumbai companion in grey denim corset top and wide-leg jeans inside a warm luxury boutique lounge',
    category: 'lifestyle',
  },
  'mumbai-companion-bandra-cafe-portrait.webp': {
    title: 'Bandra Artisan Cafe Look',
    alt: 'Mumbai social companion smiling in a warm-lit Bandra boutique cafe setting',
    category: 'lifestyle',
  },
  'mumbai-companion-contemporary-street-style.webp': {
    title: 'Contemporary Street-Style Editorial',
    alt: 'Curly-haired Mumbai companion in patterned caramel zip top posing against a textured heritage stone wall',
    category: 'editorial',
  },
  'mumbai-companion-white-evening-gown-gala.webp': {
    title: 'White Evening Gown Gala Portrait',
    alt: 'Curly-haired Mumbai gala companion in a fitted white evening gown inside a marble luxury foyer',
    category: 'editorial',
  },
  'mumbai-companion-pink-kurti-balcony-portrait.webp': {
    title: 'Pink Embroidered Kurti Balcony Portrait',
    alt: 'Smiling Mumbai companion in a pink embroidered kurti on a sunlit terrace balcony',
    category: 'portraits',
  },
  'mumbai-companion-heritage-terrace-lifestyle.webp': {
    title: 'Heritage Terrace Lifestyle Capture',
    alt: 'Mumbai cultural companion in traditional pink embroidered kurti leaning along a terrace railing',
    category: 'lifestyle',
  },
  'mumbai-companion-thane-ethnic-portrait.webp': {
    title: 'Thane Cultural Ethnic Portrait',
    alt: 'Warm portrait of a Mumbai companion in pink embroidered ethnic wear suited for Thane cultural outings',
    category: 'portraits',
  },
};

function assignCategory(filename) {
  if (SEO_IMAGE_METADATA[filename]) {
    return SEO_IMAGE_METADATA[filename].category;
  }
  const lower = filename.toLowerCase();
  if (lower.includes('logo')) {
    return 'branding';
  }
  const match = filename.match(/^s(\d+)\./i);
  if (match) {
    const num = parseInt(match[1], 10);
    if (num % 3 === 0) return 'editorial';
    if (num % 3 === 1) return 'portraits';
    return 'lifestyle';
  }
  return 'portraits';
}

function generateManifest() {
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`Images directory not found at: ${IMAGES_DIR}`);
    process.exit(1);
  }

  const allEntries = fs.readdirSync(IMAGES_DIR);
  const imageFiles = allEntries
    .filter((file) => {
      const fullPath = path.join(IMAGES_DIR, file);
      if (!fs.statSync(fullPath).isFile()) return false;
      const ext = path.extname(file).toLowerCase();
      return IMAGE_EXTENSIONS.has(ext);
    })
    .sort(naturalSort);

  console.log(`Discovered ${imageFiles.length} images in ${IMAGES_DIR}`);

  const manifest = imageFiles.map((filename, index) => {
    const customMeta = SEO_IMAGE_METADATA[filename];
    const title = customMeta ? customMeta.title : cleanTitle(filename);
    const category = assignCategory(filename);
    const alt = customMeta
      ? customMeta.alt
      : `${title} - High society companionship portfolio in Mumbai`;
    const id = `img-${index + 1}-${path.basename(filename, path.extname(filename)).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    
    return {
      id,
      filename,
      path: `/images/${filename}`,
      title,
      alt,
      category,
      order: index + 1,
    };
  });

  const fileContent = `/**
 * AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY
 * Generated by scripts/generateImageManifest.cjs
 * Run 'npm run generate:images' to regenerate.
 * Total images: ${manifest.length}
 */

export interface ManifestImage {
  id: string;
  filename: string;
  path: string;
  title: string;
  alt: string;
  category: 'portraits' | 'editorial' | 'lifestyle' | 'branding';
  order: number;
}

export const IMAGE_MANIFEST: ManifestImage[] = ${JSON.stringify(manifest, null, 2)};

export const TOTAL_MANIFEST_IMAGES = IMAGE_MANIFEST.length;

export const getImageByFilename = (filename: string): ManifestImage | undefined => {
  return IMAGE_MANIFEST.find((img) => img.filename === filename);
};

export const getImagesByCategory = (category: ManifestImage['category']): ManifestImage[] => {
  return IMAGE_MANIFEST.filter((img) => img.category === category);
};
`;

  // Ensure directory exists
  const outDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(OUTPUT_FILE, fileContent, 'utf-8');

  const previewContent = `/**
 * AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY
 * Lightweight 6-item preview slice for HomePage to avoid bundling the full manifest.
 */
import type { ManifestImage } from './imageManifest';

export const GALLERY_PREVIEW_IMAGES: ManifestImage[] = ${JSON.stringify(manifest.slice(0, 6), null, 2)};

export const TOTAL_MANIFEST_IMAGES = ${manifest.length};
`;
  fs.writeFileSync(PREVIEW_OUTPUT_FILE, previewContent, 'utf-8');
  console.log(`Successfully generated image manifest at: ${OUTPUT_FILE} (${manifest.length} images)`);
}

generateManifest();
