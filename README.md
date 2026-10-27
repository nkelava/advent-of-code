# Advent of Code

My solutions to [Advent of Code](https://adventofcode.com), the yearly series of Christmas-themed programming puzzles. Everything is written in plain JavaScript and runs on Node.js with no dependencies.

Each day lives in its own folder with the puzzle description, my puzzle input and the solution, so any day can be read and run on its own.

## Progress

| Year | Days     | Notes                                                                 |
| ---- | -------- | --------------------------------------------------------------------- |
| 2022 | 1–13     | CommonJS (`require`). Day 13 is a work in progress.                   |
| 2025 | 1–5      | ES modules (`import`). Day 5 part 2 is a work in progress.            |

## Prerequisites

- [Node.js](https://nodejs.org) 22 or newer

That's it — there is no `package.json`, nothing to install and no build step. The 2025 solutions use `import` syntax without a `package.json`, which relies on Node's automatic ES module detection (available by default in Node 22).

## Getting started

```bash
git clone https://github.com/nkelava/advent-of-code.git
cd advent-of-code
```

## Running a solution

Solutions read their input with a relative path (`./input.txt`), so **run them from inside the day's folder**:

```bash
cd 2022/day_01
node main.js
```

```text
Most calories that elf is carrying:  68787
Top 3 elves calorie total:  198041
```

```bash
cd 2025/day_01
node main.js
```

```text
Password is 1059.
New password is 6305.
```

Most days print the answers to both parts in one run.

### Using your own input

Puzzle inputs differ per account. To solve with yours, replace the day's `input.txt` with the input from your Advent of Code account and run `node main.js` again. (2025 day 5 currently reads `input2.txt`, which holds the example input.)

### Alternative solutions

A few days include a second approach next to `main.js`:

| File                               | What it is                                       |
| ---------------------------------- | ------------------------------------------------ |
| `2022/day_03/main_recursion.js`    | Recursive version of the solution                |
| `2022/day_04/main_opt.js`          | Optimised version of the solution                |
| `2022/day_07/main_recursion.js`    | Recursive directory-size calculation             |

2022 day 12 implements both A\* and BFS path finding. Switch between them with the `isAstar` flag in `2022/day_12/main.js`.

## Project structure

```text
advent-of-code/
├── 2022/
│   ├── day_01/
│   │   ├── README.md        # puzzle description (with link to the original)
│   │   ├── input.txt        # puzzle input
│   │   └── main.js          # solution entry point
│   ├── ...
│   ├── day_10/              # larger days are split into modules
│   │   ├── cpu.js           #   (cpu.js, crt.js, device.js, ...)
│   │   └── main.js
│   ├── day_12/
│   │   ├── astar/           # A* search and priority queue
│   │   ├── bfs/             # breadth-first search and queue
│   │   ├── common/          # shared heightmap and position classes
│   │   └── main.js
│   └── day13/
└── 2025/
    └── day_01/
        ├── instructions.md  # puzzle description
        ├── input.txt        # puzzle input
        └── main.js          # solution entry point
```

Conventions:

- `main.js` is always the entry point for a day.
- The puzzle text is in `README.md` (2022) or `instructions.md` (2025).
- Inputs are read from the day folder, with Windows line endings stripped.

## Notes

Puzzles, puzzle text and the Advent of Code name belong to [Eric Wastl](https://adventofcode.com/about). This repository only contains my own solutions.
