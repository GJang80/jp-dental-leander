// Width and height of a photo in public/, read while the pages are built, so each <img> can
// carry them and the page keeps the photo's space before the file arrives.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { imageMetadata } from "astro/assets/utils";

/** Size of a site photo such as "/assets/img/exterior.jpg". Empty when the file cannot be read. */
export async function imageSize(src: string): Promise<{ width?: number; height?: number }> {
  try {
    const meta = await imageMetadata(readFileSync(join(process.cwd(), "public", src)));
    return { width: meta.width, height: meta.height };
  } catch {
    return {};
  }
}
