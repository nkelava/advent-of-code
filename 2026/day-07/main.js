import fs from "node:fs";

function readDescriptions(instructions) {
  const descriptions = {};

  for (const instruction of instructions) {
    const [locationName, description] = instruction.split(" is ");
    descriptions[locationName] = description;
  }

  return descriptions;
}

function findLocation(locationName, descriptions, knownLocations = {}) {
  if (knownLocations[locationName]) {
    return knownLocations[locationName];
  }

  const description = descriptions[locationName];
  let coordinates;

  if (description.startsWith("at ")) {
    coordinates = description.replace("at ", "").split(",").map(Number);
  } else if (description.startsWith("between ")) {
    const [firstName, secondName] = description
      .replace("between ", "")
      .split(" and ");
    const [firstX, firstY] = findLocation(
      firstName,
      descriptions,
      knownLocations,
    );
    const [secondX, secondY] = findLocation(
      secondName,
      descriptions,
      knownLocations,
    );

    coordinates = [(firstX + secondX) / 2, (firstY + secondY) / 2];
  } else {
    const [offset, startName] = description.split(" from ");
    const [moveX, moveY] = offset.split(",").map(Number);
    const [startX, startY] = findLocation(
      startName,
      descriptions,
      knownLocations,
    );

    coordinates = [startX + moveX, startY + moveY];
  }

  knownLocations[locationName] = coordinates;
  return coordinates;
}

try {
  const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");
  const descriptions = readDescriptions(input);
  const [x, y] = findLocation("SHOVEL", descriptions);

  console.log(`The emergency backup shovel is at ${x},${y}.`);
} catch (error) {
  console.error(error);
}
