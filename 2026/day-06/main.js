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

function measureDistances(connections, startLights) {
  const distances = new Map(startLights.map((light) => [light, 0]));
  const queue = [...startLights];
  let next = 0;

  while (next < queue.length) {
    const light = queue[next++];

    for (const neighbor of connections.get(light)) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, distances.get(light) + 1);
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

function measureDistancesFromEdge(connections) {
  return measureDistances(connections, findEdgeLights(connections));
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

function layOutGrid(connections) {
  const sideLength = Math.round(Math.sqrt(connections.size));
  const corners = [...connections.keys()].filter(
    (light) => connections.get(light).size === 2,
  );

  const firstCorner = corners[0];
  const distancesFromFirst = measureDistances(connections, [firstCorner]);
  const secondCorner = corners.find(
    (light) => distancesFromFirst.get(light) === sideLength - 1,
  );
  const distancesFromSecond = measureDistances(connections, [secondCorner]);

  const layout = new Map();

  for (const [light, distanceFromFirst] of distancesFromFirst) {
    const distanceFromSecond = distancesFromSecond.get(light);
    const x = (distanceFromFirst - distanceFromSecond + sideLength - 1) / 2;
    const y = distanceFromFirst - x;
    layout.set(light, { x, y });
  }

  return layout;
}

function findOrientation(layout, targets) {
  const [targetOne, targetTwo, targetThree] = targets;
  const one = layout.get("1");

  for (const swapAxes of [false, true]) {
    for (const flipX of [1, -1]) {
      for (const flipY of [1, -1]) {
        const orient = ({ x, y }) => {
          const dx = x - one.x;
          const dy = y - one.y;
          return swapAxes
            ? { x: flipX * dy, y: flipY * dx }
            : { x: flipX * dx, y: flipY * dy };
        };

        const two = orient(layout.get("2"));
        const three = orient(layout.get("3"));

        const twoFits =
          two.x === targetTwo.x - targetOne.x &&
          two.y === targetTwo.y - targetOne.y;
        const threeFits =
          three.x === targetThree.x - targetOne.x &&
          three.y === targetThree.y - targetOne.y;

        if (twoFits && threeFits) {
          return orient;
        }
      }
    }
  }
}

function findLightPosition(layout, targets, light) {
  const orient = findOrientation(layout, targets);
  const offset = orient(layout.get(light));

  return { x: targets[0].x + offset.x, y: targets[0].y + offset.y };
}

try {
  const input = fs.readFileSync("input.txt", "utf-8").trim().split(/\r?\n/);
  const connections = buildConnections(input);

  const middleLight = findMiddleLight(connections);
  console.log(`The middle light is ${middleLight}.`);

  const layout = layOutGrid(connections);
  const targets = [
    { x: 47, y: 30 },
    { x: 29, y: 59 },
    { x: 56, y: 35 },
  ];
  const { x, y } = findLightPosition(layout, targets, "2026");
  console.log(`Light 2026 is at ${x},${y}.`);
} catch (error) {
  console.error(error);
}
