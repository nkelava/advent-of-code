import fs from "node:fs";

const TREE_SYMBOL = "#";

function countSquares(forestMap) {
  const rowCount = forestMap.length;
  const columnCount = forestMap[0].length;
  let squareCount = 0;

  for (let row = 0; row < rowCount - 1; ++row) {
    const topRow = forestMap[row];

    for (let leftColumn = 0; leftColumn < columnCount - 1; ++leftColumn) {
      if (topRow[leftColumn] !== TREE_SYMBOL) continue;

      const rightLimit = Math.min(columnCount, leftColumn + rowCount - row);

      for (
        let rightColumn = leftColumn + 1;
        rightColumn < rightLimit;
        ++rightColumn
      ) {
        if (topRow[rightColumn] !== TREE_SYMBOL) continue;

        const bottomRow = forestMap[row + rightColumn - leftColumn];

        if (
          bottomRow[leftColumn] === TREE_SYMBOL &&
          bottomRow[rightColumn] === TREE_SYMBOL
        ) {
          ++squareCount;
        }
      }
    }
  }

  return squareCount;
}

try {
  const input = fs.readFileSync("./input.txt", "utf-8").trim().split("\n");

  const squareCount = countSquares(input);
  console.log(`Map contains ${squareCount} square/s.`);
} catch (error) {
  console.error(error);
}
