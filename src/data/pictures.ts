// Finds pictures by file name, and makes small versions for the web.
import { getImage } from 'astro:assets';

const shots = import.meta.glob('../assets/projects/*/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }) as Record<string, ImageMetadata>;
const papers = import.meta.glob('../assets/awards/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }) as Record<string, ImageMetadata>;

export interface Picture { url: string; small: string; w: number; h: number; wide: boolean }

async function make(src: ImageMetadata): Promise<Picture> {
  const wide = src.width > src.height;
  const at = async (width: number) => (await getImage({ src, width: Math.min(src.width, width), format: 'webp', quality: 82 })).src;
  return { url: await at(wide ? 1600 : 780), small: await at(wide ? 800 : 400), w: src.width, h: src.height, wide };
}

/** The original file, for making other sizes. */
export const projectFile = (slug: string, file?: string) => (file && shots[`../assets/projects/${slug}/${file}`]) || null;

/** A picture from src/assets/projects/<slug>/. Gives null if the file isn't there. */
export async function projectPicture(slug: string, file?: string) {
  const src = file && shots[`../assets/projects/${slug}/${file}`];
  return src ? make(src) : null;
}
export async function awardPicture(file?: string) {
  const src = file && papers[`../assets/awards/${file}`];
  return src ? make(src) : null;
}
