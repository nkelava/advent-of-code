import fs from "node:fs";

function buildConnections(instructions) {
  const connections = new Map();

  const connect = (light, neighbor) => {
    if (!connections.has(light)) {
      connections.set(light, new Set());
    }
    connections.get(light).add(neighbor);
  };

  for (const instruction of instructions) {
    const [light, neighborsList] = instruction.split("-");
    const neighbors = neighborsList.split(",");

    for (const neighbor of neighbors) {
      connect(light, neighbor);
      connect(neighbor, light);
    }
  }

  return connections;
}

try {
  const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

  const connections = buildConnections(input);
  const middleLight = 0;

  console.log(connections);
  console.log(`The middle light is ${middleLight}.`);
} catch (error) {
  console.error(error);
}
