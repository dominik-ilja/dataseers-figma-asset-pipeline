var logoFolderPath = "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos";
var outputFolderPath = "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos"
var logPath = "C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logs\\log.1752164726123.txt";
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
var outputFolder = new Folder("C:\\Users\\DominikJulak\\Desktop\\Main\\DataSeers\\GitHub\\figma-assets-pipeline\\logos");
var logoFiles = logoFolder.getFiles();

logFile.writeln("Processing files");

processFiles(logoFiles);

logFile.writeln("--------------------");
logFile.close();