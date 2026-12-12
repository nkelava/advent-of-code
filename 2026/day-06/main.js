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
    const [light, neighborList] = instruction.split("-");
    const neighbors = neighborList.split(",");

    for (const neighbor of neighbors) {
      connect(light, neighbor);
      connect(neighbor, light);
    }
  }

  return connections;
}

function findEdgeLights(connections) {
  const edgeLights = [];

  for (const [light, neighbors] of connections) {
    if (neighbors.size < 4) {
      edgeLights.push(light);
    }
  }

  return edgeLights;
}

function measureDistancesFromEdge(connections) {
  const edgeLights = findEdgeLights(connections);
  const distances = new Map(edgeLights.map((light) => [light, 0]));
  const queue = [...edgeLights];

  while (queue.length > 0) {
    const light = queue.shift();

    for (const neighbor of connections.get(light)) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, distances.get(light) + 1);
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

function findMiddleLight(connections) {
  const distances = measureDistancesFromEdge(connections);

  let middleLight = null;
  let largestDistance = -1;

  for (const [light, distance] of distances) {
    if (distance > largestDistance) {
      largestDistance = distance;
      middleLight = light;
    }
  }

  return middleLight;
}

try {
  const input = fs.readFileSync("input.txt", "utf-8").trim().split("\n");

  const connections = buildConnections(input);
  const middleLight = findMiddleLight(connections);

  console.log(`The middle light is ${middleLight}.`);
} catch (error) {
  console.error(error);
}
