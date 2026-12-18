import fs from "node:fs";

try {
  const input = fs.readFileSync("input2.txt", "utf-8").trim().split("\n");

  console.log(input);
} catch (error) {
  console.error(error);
}
