import fs from "node:fs";

const COLOR_ORDER = "roygbv";

try {
  const input = fs.readFileSync("./input.txt", "utf-8").trim();
  let current = 0;
  let distance = 0;

  for (const color of input) {
    const next = COLOR_ORDER.indexOf(color);
    distance +=
      ((next - current + COLOR_ORDER.length - 1) % COLOR_ORDER.length) + 1;
    current = next;
  }

  console.log(`Distance traveled is ${distance}.`);
} catch (error) {
  console.error(error);
}
