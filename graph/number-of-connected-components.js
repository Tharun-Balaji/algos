


const explore = (graph, src, visited) => {

  const node = String(src);

  if (visited.has(node)) return false;

  visited.add(node);

  for (const neighbor of graph[src]) {
    explore(graph, neighbor, visited);
  };

  return true;

}

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
const countCompleteComponents = function (n, edges) {

  const graph = new Array(n).fill(null).map(() => []);

  for (const [x, y] of edges) {

    graph[x].push(y);
    graph[y].push(x);


  }

  const visited = new Set();

  let cnt = 0;

  for (const node in graph) {
    console.log(visited);
    if (explore(graph, node, visited) == true) {
      cnt++;
    }
  }

  return cnt;
};


console.log(countCompleteComponents(6, [[0, 1], [0, 2], [1, 2], [3, 4]]))
console.log(countCompleteComponents(6, [[0, 1], [0, 2], [1, 2], [3, 4], [3, 5]] ))


