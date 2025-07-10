// take file names and separate them
//

/**
 * We're going to have files that follow this format: ComplianSeer - Horizontal - Dark.[svg|png]
 * We will want to use the files parts to create a directory structure
 * ComplianSeer > Ext > Mode > Variants
 */

// read all the files from logos

const fs = require("fs");
const path = require("path");

function createDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const outputDir = path.join(__dirname, "../build");

createDir(outputDir);

const logos = fs.readdirSync(path.join(__dirname, "../logos"));

// this will be a loop

const logo = logos[0];
const ext = path.extname(logo);
const filename = path.basename(logo, ext);
const [product, variant, mode] = filename.split(" - ");

console.log({ logo, ext, filename, product, variant, mode });
