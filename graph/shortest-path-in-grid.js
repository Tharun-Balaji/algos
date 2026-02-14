const { Deque } = require('../dataStructure.js');

/**
 * @param {number[][]} grid
 * @return {number}
 */

const directionMatrix = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1]
];


const explore_neighbors = (grid, r, c, rq, cq, visited, nodes_in_next_layer) => {

  for ([dr, dc] of directionMatrix) {

    const rr = r + dr;
    const cc = c + dc;

    // if invalid, continue
    if (rr < 0 || rr >= grid.length) continue;
    if (cc < 0 || cc >= grid.length) continue;
    if (grid[cc][cc] !== 0) continue;
    if (visited[rr][cc]) continue;

    rq.addBack(rr); // add to queue
    cq.addBack(cc); // add to queue
    visited[rr][cc] = true; // mark visited
    nodes_in_next_layer++;



  }

};

var shortestPathBinaryMatrix = function (grid) {

  const n = grid.length;

  const R = n, C = n;
  const sr = 0, sc = 0;
  const rq = new Deque(), cq = new Deque();
  const er = n - 1, ec = n - 1;

  let move_count = 0;
  let nodes_left_in_layer = 0;
  let nodes_in_next_layer = 0;

  let reached_end = false;

  const visited = new Array(n).fill(null).map(() => new Array(n).fill(false));

  if (grid[sr][sc] == 0) {
    rq.addBack(sr);
    cq.addBack(sc);
    visited[sr][sc] = true;
  }

  while (!rq.isEmpty()) {

    const r = rq.removeFront();
    const c = cq.removeFront();

    if (r === er && c === ec) {
      reached_end = true;
      break;
    }

    explore_neighbors(grid, r, c, rq, cq, visited, nodes_in_next_layer);
    nodes_left_in_layer--;

    if (nodes_left_in_layer === 0) {
      nodes_left_in_layer = nodes_in_next_layer;
      nodes_in_next_layer = 0;
      move_count++;
    }



  }


  return reached_end ? move_count : -1;

};

console.log(shortestPathBinaryMatrix(
  [
    [0, 0, 0],
    [1, 1, 0],
    [1, 1, 0]]
));





/**
 * BFS
 * *Time: O(N)
 * *Space: O(N)
 */
// Runtime: 108 ms, faster than 86.30% of JavaScript online submissions for Shortest Path in Binary Matrix.
// Memory Usage: 45.5 MB, less than 96.71% of JavaScript online submissions for Shortest Path in Binary Matrix.
const shortestPathBinaryMatrix = grid => {
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];

  if (grid[0][0] === 1) return -1;

  const N = grid.length;
  const queue = [[0, 0, 1]]; // [row, col, path]

  while (queue.length) {
    const [row, col, path] = queue.shift();

    if (row === N - 1 && col === N - 1) return path; // reached destination

    for (const [dx, dy] of directions) { // traverse adjacents
      let x = row + dx;
      let y = col + dy;

      // if invalid, continue
      if (x < 0 || x >= N) continue;
      if (y < 0 || y >= N) continue;
      if (grid[x][y] !== 0) continue;

      queue.push([x, y, path + 1]); // add new path to queue
      grid[x][y] = 1; // mark visited
    }
  }

  return -1;
};