const fs = require("fs");
const path = require("path");

function createDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const outputDir = path.join(__dirname, "../build");
createDir(outputDir);

const logosDir = path.join(__dirname, "../logos");
const logos = fs.readdirSync(logosDir);

for (const logo of logos) {
  const logoPath = path.join(logosDir, logo);
  const ext = path.extname(logo);
  const cleanExt = ext.replace(".", "").toUpperCase();
  const filename = path.basename(logo, ext);
  const [product, variant, mode] = filename.split(" - ");

  const assetDir = path.join(outputDir, product, mode, cleanExt);
  const assetPath = path.join(assetDir, logo);
  createDir(assetDir);

  fs.copyFileSync(logoPath, assetPath);

  console.log({ logo, ext, cleanExt, filename, product, variant, mode });
}
