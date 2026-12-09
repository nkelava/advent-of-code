import fs from "node:fs";

const MAX_PRESSES = 3;

function parseButton(label) {
  if (label === "oct") {
    return (screen) => Number(screen.toString(8));
  }

  if (label === "bksp") {
    return (screen) => Math.floor(screen / 10);
  }

  if (label.includes("->")) {
    const [search, replacement] = label.split("->");
    return (screen) => Number(String(screen).replaceAll(search, replacement));
  }

  if (label.startsWith("*")) {
    const factor = Number(label.slice(1));
    return (screen) => screen * factor;
  }

  if (label.startsWith("/")) {
    const divisor = Number(label.slice(1));
    return (screen) => Math.floor(screen / (divisor || 1));
  }

  return (screen) => Number(String(screen) + label);
}

try {
  const input = fs
    .readFileSync("input.txt", "utf-8")
    .trim()
    .split(/\s+/)
    .map((token) => parseButton(token.slice(1, -1)));

  const reachedNumbers = new Set([0]);

  let sequences = [[]];

  for (let pressCount = 1; pressCount <= MAX_PRESSES; pressCount++) {
    sequences = sequences.flatMap((sequence) =>
      input.map((button) => [...sequence, button]),
    );

    for (const sequence of sequences) {
      reachedNumbers.add(
        sequence.reduce((screen, button) => button(screen), 0),
      );
    }
  }

  const sumOfReachedNumbers = [...reachedNumbers].reduce(
    (sum, number) => sum + number,
    0,
  );

  console.log(sumOfReachedNumbers);
} catch (error) {
  console.error(error);
}
