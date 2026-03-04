import Image from "next/image";
import fs from "fs";
import path from "path";
import GalleryClient from "./GalleryClient";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function getPngAspectRatio(filepath: string): number {
  try {
    const buf = Buffer.alloc(24);
    const fd = fs.openSync(filepath, "r");
    fs.readSync(fd, buf, 0, 24, 0);
    fs.closeSync(fd);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    return w / h;
  } catch {
    return 3 / 4;
  }
}

type GalleryImage = { src: string; ar: number };

type Row =
  | { type: "pair"; left: GalleryImage; right?: GalleryImage }
  | { type: "full"; img: GalleryImage };

function getGalleryImages(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public", "gallery");
  try {
    return fs
      .readdirSync(galleryDir)
      .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
      .sort((a, b) => {
        const numA = parseInt(a, 10);
        const numB = parseInt(b, 10);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
        return a.localeCompare(b);
      })
      .map((f) => ({
        src: `/gallery/${encodeURIComponent(f)}`,
        ar: getPngAspectRatio(path.join(galleryDir, f)),
      }));
  } catch {
    return [];
  }
}

function buildRows(images: GalleryImage[]): Row[] {
  const rows: Row[] = [];
  let i = 0;
  let normalCount = 0;

  while (i < images.length) {
    if (normalCount === 4) {
      rows.push({ type: "full", img: images[i] });
      normalCount = 0;
      i++;
    } else {
      const left = images[i];
      i++;
      normalCount++;
      let right: GalleryImage | undefined;
      if (i < images.length && normalCount < 4) {
        right = images[i];
        i++;
        normalCount++;
      }
      rows.push({ type: "pair", left, right });
    }
  }

  return rows;
}

export default function GallerySection() {
  const images = getGalleryImages();
  if (images.length === 0) return null;

  const rows = buildRows(images);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F5]">
      {/* Background flower */}
      <div className="absolute inset-0">
        <Image
          src="/background-flower.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      <GalleryClient rows={rows} />
    </section>
  );
}
