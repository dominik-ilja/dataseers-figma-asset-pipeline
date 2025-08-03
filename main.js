const childProcess = require("child_process");
const path = require("path");
const fs = require("fs");

function joinEscaped(...strs) {
  return path.join(...strs).replace(/\\/g, "\\\\");
}

// these could be updated with an environment variable
// or passed in with params
const scriptsFolder = joinEscaped(__dirname, "scripts");
const logosFolder = joinEscaped(__dirname, "logos");
const outputFolder = logosFolder;
const logsFolder = joinEscaped(__dirname, "logs");

const jsScriptPath = joinEscaped(scriptsFolder, "Illustrator.jsx");
const vbsScriptPath = joinEscaped(scriptsFolder, "run-illustrator.vbs");

[scriptsFolder, outputFolder, logsFolder].forEach((s) => {
  if (!fs.existsSync(s)) {
    fs.mkdirSync(s);
  }
});

function createJsScript() {
  return `
var logoFolderPath = "${logosFolder}";
var outputFolderPath = "${outputFolder}"
var logPath = "${joinEscaped(logsFolder, "log" + "." + new Date().getTime() + ".txt")}";
var logFile = new File(logPath);

logFile.open("a");
logFile.writeln(logoFolderPath);

function join(strs) {
  if (strs.length === 0) return "";

  var output = strs[0];

  for (var i = 1; i < strs.length; i++) {
    output = output + "/" + strs[i];
  }

  return output;
}

function lastIdx(str, ch) {
  var idx = -1;

  for (var i = str.length - 1; i >= 0; i--) {
    if (str[i] === ch) return i;
  }

  return idx;
}

function ext(str) {
  var idx = str.lastIndexOf(".");

  return idx <= 0 ? "" : str.substring(idx);
}

function basename(str) {
  var idx = str.lastIndexOf(".");

  return idx <= 0 ? str : str.substring(0, idx);
}

function processFiles(files) {
  for (var i = 0; i < files.length; i++) {
    var file = files[i];

    if (ext(file.name) !== ".svg") continue;

    if (file instanceof File) {
      var base = basename(file.name);

      var doc = app.open(file);
      app.activeDocument = doc;

      if (doc.documentColorSpace === DocumentColorSpace.RGB) {
        app.executeMenuCommand("doc-color-cmyk");
      }

      var outputFile = new File(join([outputFolder, base + ".ai"]));
      doc.saveAs(outputFile);

      if (app.documents.length > 0) {
        app.activeDocument.close();
      }
    }
  }
}

var logoFolder = Folder(logoFolderPath);
var outputFolder = new Folder("${outputFolder}");
var logoFiles = logoFolder.getFiles();

logFile.writeln("Processing files");

processFiles(logoFiles);

logFile.close();
`.trim();
}

function createVbsScript() {
  var seconds = 5;
  return `
Set app = CreateObject("Illustrator.Application")
WScript.Sleep ${seconds}000 ' wait ${seconds} seconds
app.DoJavaScriptFile("${jsScriptPath}")
`.trim();
}

console.log("Creating JS script...");
fs.writeFileSync(jsScriptPath, createJsScript());
console.log("Created JS script");

console.log("Creating VBS script...");
fs.writeFileSync(vbsScriptPath, createVbsScript());
console.log("Created VBS script");

console.log("Running VBS script...");
childProcess.execSync(`cscript //nologo ${vbsScriptPath}`);
console.log("Finished running");

childProcess.execSync(`node ${path.join(__dirname, "./scripts/build-directory.js")}`);
childProcess.execSync(
  `node ${path.join(__dirname, "./scripts/clean-logos-directory.js")}`
);
