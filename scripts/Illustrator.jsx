var logoFolderPath =
  "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos";
var outputFolderPath =
  "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos";
var logPath =
  "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logs\\log.1752161422364.txt";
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
    if (str[i] === ch) {
      idx = i;
      break;
    }
  }

  return idx;
}

function ext(str) {
  const idx = lastIdx(str, ".");
  return idx <= 0 ? "" : str.substring(idx);
}

function basename(str) {
  var idx = lastIdx(str, ".");

  return idx <= 0 ? str : str.substring(0, idx);
}

var logoFolder = Folder(logoFolderPath);
var outputFolder = new Folder(
  "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos"
);
var logoFiles = logoFolder.getFiles();

logFile.writeln("Processing files");

for (var i = 0; i < logoFiles.length; i++) {
  var file = logoFiles[i];

  logFile.writeln(ext(file));
  if (ext(file) !== ".svg") continue;

  if (file instanceof File) {
    logFile.writeln(file);
    var base = basename(file.name);

    var doc = app.open(file);
    app.activeDocument = doc;

    if (doc.documentColorSpace === DocumentColorSpace.RGB) {
      logFile.writeln("Updating color space to CMYK");
      app.executeMenuCommand("doc-color-cmyk");
    }

    var outputFile = new File(join([outputFolder, base + ".ai"]));
    doc.saveAs(outputFile);

    if (app.documents.length > 0) {
      app.activeDocument.close();
    }
  }
}

logFile.writeln("--------------------");
logFile.close();
