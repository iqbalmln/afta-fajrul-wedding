import Image from "next/image";
import fs from "fs";
import path from "path";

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
    return 3 / 4; // default portrait
  }
}

type GalleryImage = { src: string; ar: number };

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

type Row =
  | { type: "pair"; left: GalleryImage; right?: GalleryImage }
  | { type: "full"; img: GalleryImage };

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

      <div className="relative z-10 px-4 py-14">
        {/* Title */}
        <div className="text-center mb-10">
          <p className="font-swirly text-[#8B1A1A]" style={{ fontSize: 36 }}>
            Gallery of
          </p>
          <h2
            className="font-swirly text-[#8B1A1A] leading-tight"
            style={{ fontSize: 52 }}
          >
            Afta &amp; Fajri
          </h2>
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-2">
          {rows.map((row, rowIdx) =>
            row.type === "full" ? (
              <div
                key={rowIdx}
                className="relative w-full rounded-lg overflow-hidden"
                style={{ aspectRatio: row.img.ar }}
              >
                <Image
                  src={row.img.src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
            ) : (
              <div key={rowIdx} className="flex gap-2">
                {/* Left */}
                <div
                  className="relative rounded-lg overflow-hidden"
                  style={{
                    flexGrow: row.left.ar,
                    flexShrink: 0,
                    flexBasis: 0,
                    aspectRatio: row.left.ar,
                  }}
                >
                  <Image
                    src={row.left.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="50vw"
                  />
                </div>
                {/* Right */}
                {row.right ? (
                  <div
                    className="relative rounded-lg overflow-hidden"
                    style={{
                      flexGrow: row.right.ar,
                      flexShrink: 0,
                      flexBasis: 0,
                      aspectRatio: row.right.ar,
                    }}
                  >
                    <Image
                      src={row.right.src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                  </div>
                ) : (
                  <div style={{ flexGrow: row.left.ar }} />
                )}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
