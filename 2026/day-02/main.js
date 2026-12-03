import fs from "node:fs";

const COLOR_ORDER = "roygbv";
const FURTHEST_FIRST_ORDER = "rvbgyo";

function rearrangeInput(colors) {
  const counts = new Map();

  for (const color of colors) {
    counts.set(color, (counts.get(color) ?? 0) + 1);
  }

  return [...FURTHEST_FIRST_ORDER]
    .map((color) => color.repeat(counts.get(color) ?? 0))
    .join("");
}

function getTotalDistance(waypoints) {
  let current = 0;
  let distance = 0;

  for (const color of waypoints) {
    const next = COLOR_ORDER.indexOf(color);
    distance +=
      ((next - current + COLOR_ORDER.length - 1) % COLOR_ORDER.length) + 1;
    current = next;
  }

  return distance;
}

try {
  const input = fs.readFileSync("./input.txt", "utf-8").trim();
  const rearrangedInput = rearrangeInput(input);

  const distance = getTotalDistance(input);
  const rearrangedDistance = getTotalDistance(rearrangedInput);

  console.log(`Distance traveled is ${distance}.`);
  console.log(`Distance traveled after rearranging is ${rearrangedDistance}.`);
} catch (error) {
  console.error(error);
}
