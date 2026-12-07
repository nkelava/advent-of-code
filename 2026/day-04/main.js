import fs from "node:fs";

const UNKNOWN_COLOR = "?";

function patternFits(barcode, patternLength) {
  const patternColors = new Array(patternLength).fill(null);

  for (let i = 0; i < barcode.length; ++i) {
    const color = barcode[i];

    if (color === UNKNOWN_COLOR) continue;

    const patternPosition = i % patternLength;
    const patternColor = patternColors[patternPosition];

    if (patternColor === null) {
      patternColors[patternPosition] = color;
    } else if (patternColor !== color) {
      return false;
    }
  }

  return true;
}

function minInstructions(barcode) {
  for (let patternLength = 1; patternLength < barcode.length; ++patternLength) {
    if (patternFits(barcode, patternLength)) {
      return patternLength;
    }
  }

  return barcode.length;
}

try {
  const input = fs.readFileSync("./input.txt", "utf-8").trim().split("\n");

  const perBarcodeTotal = input.reduce(
    (total, barcode) => total + minInstructions(barcode),
    0,
  );
  const joinedBarcodeTotal = minInstructions(input.join(""));

  console.log(
    `Total instructions for each barcode separately: ${perBarcodeTotal}.`,
  );
  console.log(
    `Instructions for the single joined barcode: ${joinedBarcodeTotal}.`,
  );
} catch (error) {
  console.error(error);
}
