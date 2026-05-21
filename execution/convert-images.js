const fs = require("fs");
const path = require("path");

let sharp;

try {
  sharp = require("sharp");
} catch {
  sharp = null;
}

const ROOT = path.resolve(__dirname, "..", "public", "images");
const SOURCE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);

function walk(dirPath, files = []) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      walk(fullPath, files);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (SOURCE_EXTENSIONS.has(ext)) {
      files.push(fullPath);
    }
  }

  return files;
}

async function convertFile(sourcePath) {
  const targetPath = sourcePath.replace(/\.(jpg|jpeg|png)$/i, ".webp");

  await sharp(sourcePath)
    .webp({ quality: 82, effort: 4 })
    .toFile(targetPath);

  console.log(`converted: ${path.relative(path.resolve(__dirname, ".."), sourcePath)} -> ${path.relative(path.resolve(__dirname, ".."), targetPath)}`);
}

async function main() {
  if (!sharp) {
    console.log("sharp not found. Convert images manually (e.g. Squoosh) or install sharp to use this script.");
    return;
  }

  if (!fs.existsSync(ROOT)) {
    console.log("public/images not found. Nothing to convert.");
    return;
  }

  const sourceFiles = walk(ROOT);

  if (sourceFiles.length === 0) {
    console.log("No .jpg/.jpeg/.png files found under public/images.");
    return;
  }

  for (const sourceFile of sourceFiles) {
    await convertFile(sourceFile);
  }

  console.log(`done: ${sourceFiles.length} file(s) converted`);
}

main().catch((error) => {
  console.error("image conversion failed:", error);
  process.exit(1);
});
