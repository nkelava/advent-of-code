import fs from "node:fs";

const MAX_PRESSES = 3;
const SCREEN_LIMIT = 9999;
const NO_PRESS_LIMIT = Infinity;
const NO_SCREEN_LIMIT = Infinity;

function press(value, button) {
  const label = button.slice(1, -1);

  if (label === "oct") {
    return Number(value.toString(8));
  }

  if (label === "bksp") {
    return Math.floor(value / 10);
  }

  if (label.includes("->")) {
    const [from, to] = label.split("->");
    return Number(String(value).replaceAll(from, to));
  }

  if (label.startsWith("*")) {
    return value * Number(label.slice(1));
  }

  if (label.startsWith("/")) {
    return Math.floor(value / Number(label.slice(1)));
  }

  return Number(String(value) + label);
}

function sumReachable(buttons, maxPresses, maxValue) {
  const seen = new Set([0]);
  let current = [0];

  for (let i = 0; i < maxPresses && current.length > 0; ++i) {
    const next = [];

    for (const value of current) {
      for (const button of buttons) {
        let result = press(value, button);

        if (result > maxValue) {
          result = value;
        }

        if (!seen.has(result)) {
          seen.add(result);
          next.push(result);
        }
      }
    }

    current = next;
  }

  let sum = 0;

  for (const value of seen) {
    sum += value;
  }

  return sum;
}

try {
  const input = fs.readFileSync("input.txt", "utf-8").trim().split(/\s+/);

  const limitedPressesSum = sumReachable(input, MAX_PRESSES, NO_SCREEN_LIMIT);
  const anyPressesSum = sumReachable(input, NO_PRESS_LIMIT, SCREEN_LIMIT);

  console.log(`Sum with at most ${MAX_PRESSES} presses: ${limitedPressesSum}.`);
  console.log(
    `Sum with any number of presses (screen limit ${SCREEN_LIMIT}): ${anyPressesSum}.`,
  );
} catch (error) {
  console.error(error);
}
