// Generates clean web brand assets in public/ from the original Zelivon Labs logo files.
// Usage: npm run assets   (source files are expected one folder above the project root)
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = {
  logo: path.resolve(root, "..", "Zelivon Labs logo.png"),
  mark: path.resolve(root, "..", "zelivon-avatar-z.png"),
};
const out = path.join(root, "public");
const brand = path.join(out, "brand");

// Converts the near-white background (including its faint texture) to transparency,
// un-mixing anti-aliased edge pixels from white so no halo remains on light surfaces.
async function knockOutWhite(file, low = 16, high = 52) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const d = 255 - Math.min(data[i], data[i + 1], data[i + 2]);
    let a = d <= low ? 0 : d >= high ? 1 : (d - low) / (high - low);
    if (a > 0 && a < 1) {
      for (let c = 0; c < 3; c++) {
        data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - 255 * (1 - a)) / a)));
      }
    }
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: info }).png().toBuffer().then((buf) => sharp(buf).trim({ threshold: 1 }).png().toBuffer());
}

function icoFromPng(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
}

async function square(buf, size, pad, background) {
  const inner = Math.round(size * (1 - pad * 2));
  const resized = await sharp(buf).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: resized, gravity: "center" }])
    .png({ compressionLevel: 9, palette: true })
    .toBuffer();
}

await mkdir(brand, { recursive: true });
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const white = { r: 255, g: 255, b: 255, alpha: 1 };

const mark = await knockOutWhite(src.mark);
const logo = await knockOutWhite(src.logo);

await sharp(mark).resize(256, 256, { fit: "contain", background: clear }).png({ compressionLevel: 9, palette: true }).toFile(path.join(brand, "zelivon-mark.png"));
await sharp(mark).resize(256, 256, { fit: "contain", background: clear }).webp({ quality: 90 }).toFile(path.join(brand, "zelivon-mark.webp"));
await sharp(logo).resize({ width: 720 }).png({ compressionLevel: 9, palette: true }).toFile(path.join(brand, "zelivon-logo.png"));
await sharp(logo).resize({ width: 720 }).webp({ quality: 90 }).toFile(path.join(brand, "zelivon-logo.webp"));

const fav32 = await square(mark, 32, 0.04, clear);
await writeFile(path.join(out, "favicon-32.png"), fav32);
await writeFile(path.join(out, "favicon.ico"), icoFromPng(fav32, 32));
await writeFile(path.join(out, "apple-touch-icon.png"), await square(mark, 180, 0.14, white));
await writeFile(path.join(out, "icon-512.png"), await square(mark, 512, 0.14, white));

const ogLogo = await sharp(logo).resize({ height: 440 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: { r: 248, g: 250, b: 252, alpha: 1 } } })
  .composite([{ input: ogLogo, gravity: "center" }])
  .png({ compressionLevel: 9, palette: true })
  .toFile(path.join(out, "og-image.png"));

console.log("Brand assets written to public/ and public/brand/");
