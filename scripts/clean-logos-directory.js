const fs = require("fs");
const path = require("path");
console.log("Clearing logo folder");

try {
  const dir = path.resolve(__dirname, "../logos");
  const files = fs.readdirSync(dir);
  console.log(files);

  files.forEach((file) => fs.rmSync(path.resolve(dir, file)));
} catch (error) {
  console.log(error);
}
