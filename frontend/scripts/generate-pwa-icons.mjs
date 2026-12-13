import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const FRONTEND_DIR = process.cwd();
const DEFAULT_SOURCE_SVG = path.join(FRONTEND_DIR, "src/modules/pwa/assets/LAB..svg");
const DEFAULT_ICONS_OUT = path.join(FRONTEND_DIR, "src/modules/pwa/assets/default-icons");
const CUSTOM_ICONS_OUT = path.join(FRONTEND_DIR, "public/icons");
const CUSTOM_SOURCE_CANDIDATES = [
  path.join(CUSTOM_ICONS_OUT, "source.svg"),
  path.join(CUSTOM_ICONS_OUT, "source.png"),
  path.join(CUSTOM_ICONS_OUT, "source.webp"),
];

function buildIcoBuffer(pngBuffers) {
  const count = pngBuffers.length;
  const headerSize = 6 + count * 16;
  const header = Buffer.alloc(headerSize);

  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(count, 4);

  let offset = headerSize;
  const chunks = [header];

  for (let i = 0; i < count; i += 1) {
    const { size, buffer } = pngBuffers[i];
    const entryOffset = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, entryOffset);
    header.writeUInt8(size >= 256 ? 0 : size, entryOffset + 1);
    header.writeUInt8(0, entryOffset + 2);
    header.writeUInt8(0, entryOffset + 3);
    header.writeUInt16LE(1, entryOffset + 4);
    header.writeUInt16LE(32, entryOffset + 6);
    header.writeUInt32LE(buffer.length, entryOffset + 8);
    header.writeUInt32LE(offset, entryOffset + 12);

    offset += buffer.length;
    chunks.push(buffer);
  }

  return Buffer.concat(chunks);
}

function detectSvgBackground(svgText) {
  const rectMatch = svgText.match(/<rect[^>]*fill=["'](#[0-9a-fA-F]{6})["'][^>]*>/i);
  return rectMatch ? rectMatch[1] : "#FFFFFF";
}

function parseHexColor(hex) {
  const normalized = hex.replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`Invalid hex color "${hex}". Expected #RRGGBB (e.g. #0B0C2A).`);
  }
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
    alpha: 1,
  };
}

function parseCliArgs(argv) {
  let isDefaultTarget = false;
  let sourceArg = null;
  let bgHex = null;

  for (const arg of argv) {
    if (arg === "--default") {
      isDefaultTarget = true;
    } else if (arg.startsWith("--bg=")) {
      bgHex = arg.slice("--bg=".length);
    } else if (!arg.startsWith("-")) {
      sourceArg = arg;
    }
  }

  return { isDefaultTarget, sourceArg, bgHex };
}

function resolveSourceFile(isDefaultTarget, sourceArg) {
  if (isDefaultTarget) {
    return DEFAULT_SOURCE_SVG;
  }

  if (sourceArg) {
    const resolved = path.resolve(FRONTEND_DIR, sourceArg);
    if (!existsSync(resolved)) {
      throw new Error(`Source icon file not found: ${resolved}`);
    }
    return resolved;
  }

  const found = CUSTOM_SOURCE_CANDIDATES.find((candidate) => existsSync(candidate));
  if (!found) {
    throw new Error(
      [
        "Nenhum ícone fonte encontrado em frontend/public/icons/.",
        "Coloque um arquivo `source.svg` (ou `source.png`) em `frontend/public/icons/`",
        "ou informe o caminho diretamente: `yarn pwa:icons ./caminho/do-icone.svg`",
      ].join("\n")
    );
  }

  return found;
}

async function generateIcons() {
  const { isDefaultTarget, sourceArg, bgHex } = parseCliArgs(process.argv.slice(2));
  const sourcePath = resolveSourceFile(isDefaultTarget, sourceArg);
  const outDir = isDefaultTarget ? DEFAULT_ICONS_OUT : CUSTOM_ICONS_OUT;
  mkdirSync(outDir, { recursive: true });

  const isSvg = path.extname(sourcePath).toLowerCase() === ".svg";
  const resolvedBg = bgHex ?? (isSvg ? detectSvgBackground(readFileSync(sourcePath, "utf8")) : "#FFFFFF");
  const bgRgb = parseHexColor(resolvedBg);

  const masterBuffer = await sharp(sourcePath, { density: 384 })
    .resize(1024, 1024, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const opaqueMasterBuffer = await sharp(masterBuffer)
    .flatten({ background: bgRgb })
    .png()
    .toBuffer();

  // Standard transparent-corner PNGs (Android / Desktop / Browser)
  await sharp(masterBuffer)
    .resize(192, 192)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, "icon-192x192.png"));

  await sharp(masterBuffer)
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, "icon-512x512.png"));

  // Multi-resolution favicon.ico (16x16, 32x32, 48x48)
  const icoPngs = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      buffer: await sharp(masterBuffer).resize(size, size).png({ compressionLevel: 9 }).toBuffer(),
    }))
  );
  writeFileSync(path.join(outDir, "favicon.ico"), buildIcoBuffer(icoPngs));

  // Opaque Apple Touch Icons (iPhone 180x180, iPad Pro 167x167, iPad 152x152)
  const appleSizes = [
    { file: "apple-touch-icon.png", size: 180 },
    { file: "apple-touch-icon-167x167.png", size: 167 },
    { file: "apple-touch-icon-152x152.png", size: 152 },
  ];
  for (const { file, size } of appleSizes) {
    await sharp(opaqueMasterBuffer)
      .resize(size, size)
      .removeAlpha()
      .png({ compressionLevel: 9 })
      .toFile(path.join(outDir, file));
  }

  // Opaque 512x512 maskable icon with safe-zone padding
  const maskableInner = await sharp(opaqueMasterBuffer)
    .resize(420, 420)
    .removeAlpha()
    .toBuffer();
  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 3,
      background: bgRgb,
    },
  })
    .composite([{ input: maskableInner, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, "icon-maskable-512x512.png"));

  // Custom target also provides /icons/icon.svg
  if (!isDefaultTarget) {
    const targetSvg = path.join(outDir, "icon.svg");
    if (isSvg) {
      copyFileSync(sourcePath, targetSvg);
    } else {
      const png512 = readFileSync(path.join(outDir, "icon-512x512.png")).toString("base64");
      writeFileSync(
        targetSvg,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><image href="data:image/png;base64,${png512}" width="512" height="512" /></svg>\n`,
        "utf8"
      );
    }
  }

  console.log(
    `[pwa:icons] Generated PWA, Apple, and favicon assets in ${path.relative(FRONTEND_DIR, outDir)} from ${path.relative(FRONTEND_DIR, sourcePath)} (background=${resolvedBg})`
  );
}

generateIcons().catch((error) => {
  console.error(`[pwa:icons] ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
});
