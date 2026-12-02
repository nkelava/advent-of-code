import fs from "node:fs";

function getProduct(numbers) {
  return numbers.reduce((product, num) => product * num, 1);
}

try {
  const input = fs
    .readFileSync("./input.txt", "utf-8")
    .trim()
    .split("\n")
    .map(Number);

  const IDS_TO_MULTIPLY = 3;
  const countByID = new Map();

  input.forEach((id) => {
    countByID.set(id, (countByID.get(id) ?? 0) + 1);
  });

  const sortedIDsDesc = [...countByID.keys()].sort(
    (a, b) => countByID.get(b) - countByID.get(a),
  );

  const mostCommonProduct = getProduct(sortedIDsDesc.slice(0, IDS_TO_MULTIPLY));
  const leastCommonProduct = getProduct(sortedIDsDesc.slice(-IDS_TO_MULTIPLY));

  console.log(
    `Product of ${IDS_TO_MULTIPLY} most common IDs is ${mostCommonProduct}.`,
  );
  console.log(
    `Product of ${IDS_TO_MULTIPLY} least common IDs is ${leastCommonProduct}.`,
  );
} catch (error) {
  console.error(error);
}
