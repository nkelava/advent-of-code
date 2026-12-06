import fs from "node:fs";

const TREE_SYMBOL = "#";

function countSquares(forestMap, includeRotated) {
  const rowCount = forestMap.length;
  const columnCount = forestMap[0].length;
  let squareCount = 0;

  for (let topRow = 0; topRow < rowCount - 1; ++topRow) {
    const topRowCells = forestMap[topRow];
    const rowsBelow = rowCount - 1 - topRow;

    for (let topColumn = 0; topColumn < columnCount; ++topColumn) {
      if (topRowCells[topColumn] !== TREE_SYMBOL) continue;

      const maxEdgeWidth = Math.min(columnCount - 1 - topColumn, rowsBelow);

      for (let edgeWidth = 1; edgeWidth <= maxEdgeWidth; ++edgeWidth) {
        const maxEdgeDrop = includeRotated
          ? Math.min(rowsBelow - edgeWidth, topColumn)
          : 0;

        for (let edgeDrop = 0; edgeDrop <= maxEdgeDrop; ++edgeDrop) {
          const hasRightCorner =
            forestMap[topRow + edgeDrop][topColumn + edgeWidth] === TREE_SYMBOL;
          const hasLeftCorner =
            forestMap[topRow + edgeWidth][topColumn - edgeDrop] === TREE_SYMBOL;
          const hasBottomCorner =
            forestMap[topRow + edgeDrop + edgeWidth][
              topColumn + edgeWidth - edgeDrop
            ] === TREE_SYMBOL;

          if (hasRightCorner && hasLeftCorner && hasBottomCorner) {
            ++squareCount;
          }
        }
      }
    }
  }

  return squareCount;
}

try {
  const input = fs.readFileSync("./input.txt", "utf-8").trim().split("\n");

  const squareCount = countSquares(input, false);
  const totalSquareCount = countSquares(input, true);

  console.log(`Map contains ${squareCount} square/s.`);
  console.log(
    `Map contains ${totalSquareCount} square/s including rotated ones.`,
  );
} catch (error) {
  console.error(error);
}
