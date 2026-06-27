import { GridNode, PathfindingStep } from '@/store/usePathfindingStore';

type Coord = { r: number, c: number };

function cloneGrid(grid: GridNode[][]): GridNode[][] {
  return grid.map(row => row.map(node => ({ ...node })));
}

function getNeighbors(r: number, c: number, rows: number, cols: number): Coord[] {
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  return dirs
    .map(([dr, dc]) => ({ r: r + dr, c: c + dc }))
    .filter(p => p.r >= 0 && p.r < rows && p.c >= 0 && p.c < cols);
}

function constructPathSteps(grid: GridNode[][], parent: Map<string, Coord>, endNode: Coord, visitedCount: number): PathfindingStep[] {
  const steps: PathfindingStep[] = [];
  let curr = parent.get(`${endNode.r},${endNode.c}`);
  const currentGrid = cloneGrid(grid);
  
  while (curr) {
    if (currentGrid[curr.r][curr.c].type !== 'start' && currentGrid[curr.r][curr.c].type !== 'end') {
      currentGrid[curr.r][curr.c].type = 'path';
      steps.push({ grid: cloneGrid(currentGrid), visitedCount });
    }
    curr = parent.get(`${curr.r},${curr.c}`);
  }
  return steps.reverse();
}

export function* bfs(grid: GridNode[][], start: Coord, end: Coord): Generator<PathfindingStep, void, unknown> {
  const rows = grid.length;
  const cols = grid[0].length;
  let currentGrid = cloneGrid(grid);
  let visitedCount = 0;
  
  const queue: Coord[] = [start];
  const visited = new Set<string>();
  const parent = new Map<string, Coord>();
  
  visited.add(`${start.r},${start.c}`);

  while (queue.length > 0) {
    const curr = queue.shift()!;
    
    if (curr.r === end.r && curr.c === end.c) {
      const pathSteps = constructPathSteps(currentGrid, parent, end, visitedCount);
      for (const step of pathSteps) yield step;
      return;
    }

    if (currentGrid[curr.r][curr.c].type !== 'start' && currentGrid[curr.r][curr.c].type !== 'end') {
      currentGrid[curr.r][curr.c].type = 'visited';
      visitedCount++;
      yield { grid: cloneGrid(currentGrid), visitedCount };
    }

    const neighbors = getNeighbors(curr.r, curr.c, rows, cols);
    for (const n of neighbors) {
      const key = `${n.r},${n.c}`;
      if (!visited.has(key) && currentGrid[n.r][n.c].type !== 'wall') {
        visited.add(key);
        parent.set(key, curr);
        queue.push(n);
        
        if (currentGrid[n.r][n.c].type !== 'end' && currentGrid[n.r][n.c].type !== 'start') {
          currentGrid[n.r][n.c].type = 'frontier';
          yield { grid: cloneGrid(currentGrid), visitedCount };
        }
      }
    }
  }
}

export function* dfs(grid: GridNode[][], start: Coord, end: Coord): Generator<PathfindingStep, void, unknown> {
  const rows = grid.length;
  const cols = grid[0].length;
  let currentGrid = cloneGrid(grid);
  let visitedCount = 0;
  
  const stack: Coord[] = [start];
  const visited = new Set<string>();
  const parent = new Map<string, Coord>();

  while (stack.length > 0) {
    const curr = stack.pop()!;
    const key = `${curr.r},${curr.c}`;
    
    if (curr.r === end.r && curr.c === end.c) {
      const pathSteps = constructPathSteps(currentGrid, parent, end, visitedCount);
      for (const step of pathSteps) yield step;
      return;
    }

    if (!visited.has(key)) {
      visited.add(key);
      
      if (currentGrid[curr.r][curr.c].type !== 'start' && currentGrid[curr.r][curr.c].type !== 'end') {
        currentGrid[curr.r][curr.c].type = 'visited';
        visitedCount++;
        yield { grid: cloneGrid(currentGrid), visitedCount };
      }

      const neighbors = getNeighbors(curr.r, curr.c, rows, cols).reverse(); // reverse for visual preference
      for (const n of neighbors) {
        const nKey = `${n.r},${n.c}`;
        if (!visited.has(nKey) && currentGrid[n.r][n.c].type !== 'wall') {
          if(!parent.has(nKey)) parent.set(nKey, curr);
          stack.push(n);
          if (currentGrid[n.r][n.c].type !== 'end' && currentGrid[n.r][n.c].type !== 'start') {
            currentGrid[n.r][n.c].type = 'frontier';
            yield { grid: cloneGrid(currentGrid), visitedCount };
          }
        }
      }
    }
  }
}

export function* dijkstra(grid: GridNode[][], start: Coord, end: Coord): Generator<PathfindingStep, void, unknown> {
  const rows = grid.length;
  const cols = grid[0].length;
  let currentGrid = cloneGrid(grid);
  let visitedCount = 0;
  
  const distances = new Map<string, number>();
  const parent = new Map<string, Coord>();
  const visited = new Set<string>();
  
  // Priority queue mock (using array for simplicity since grid is small, 
  // but a real PQ would be faster)
  let queue: { c: Coord, d: number }[] = [];
  
  distances.set(`${start.r},${start.c}`, 0);
  queue.push({ c: start, d: 0 });

  while (queue.length > 0) {
    queue.sort((a, b) => a.d - b.d);
    const curr = queue.shift()!;
    const key = `${curr.c.r},${curr.c.c}`;

    if (visited.has(key)) continue;
    visited.add(key);

    if (curr.c.r === end.r && curr.c.c === end.c) {
      const pathSteps = constructPathSteps(currentGrid, parent, end, visitedCount);
      for (const step of pathSteps) yield step;
      return;
    }

    if (currentGrid[curr.c.r][curr.c.c].type !== 'start' && currentGrid[curr.c.r][curr.c.c].type !== 'end') {
      currentGrid[curr.c.r][curr.c.c].type = 'visited';
      visitedCount++;
      yield { grid: cloneGrid(currentGrid), visitedCount };
    }

    const neighbors = getNeighbors(curr.c.r, curr.c.c, rows, cols);
    for (const n of neighbors) {
      const nKey = `${n.r},${n.c}`;
      if (!visited.has(nKey) && currentGrid[n.r][n.c].type !== 'wall') {
        const alt = curr.d + 1;
        const currentDist = distances.get(nKey) ?? Infinity;
        
        if (alt < currentDist) {
          distances.set(nKey, alt);
          parent.set(nKey, curr.c);
          queue.push({ c: n, d: alt });
          
          if (currentGrid[n.r][n.c].type !== 'end' && currentGrid[n.r][n.c].type !== 'start') {
            currentGrid[n.r][n.c].type = 'frontier';
            yield { grid: cloneGrid(currentGrid), visitedCount };
          }
        }
      }
    }
  }
}

function manhattan(a: Coord, b: Coord) {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c);
}

export function* astar(grid: GridNode[][], start: Coord, end: Coord): Generator<PathfindingStep, void, unknown> {
  const rows = grid.length;
  const cols = grid[0].length;
  let currentGrid = cloneGrid(grid);
  let visitedCount = 0;
  
  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();
  const parent = new Map<string, Coord>();
  const visited = new Set<string>();
  
  let queue: { c: Coord, f: number }[] = [];
  
  const startKey = `${start.r},${start.c}`;
  gScore.set(startKey, 0);
  fScore.set(startKey, manhattan(start, end));
  queue.push({ c: start, f: fScore.get(startKey)! });

  while (queue.length > 0) {
    queue.sort((a, b) => a.f - b.f);
    const curr = queue.shift()!;
    const key = `${curr.c.r},${curr.c.c}`;

    if (visited.has(key)) continue;
    visited.add(key);

    if (curr.c.r === end.r && curr.c.c === end.c) {
      const pathSteps = constructPathSteps(currentGrid, parent, end, visitedCount);
      for (const step of pathSteps) yield step;
      return;
    }

    if (currentGrid[curr.c.r][curr.c.c].type !== 'start' && currentGrid[curr.c.r][curr.c.c].type !== 'end') {
      currentGrid[curr.c.r][curr.c.c].type = 'visited';
      visitedCount++;
      yield { grid: cloneGrid(currentGrid), visitedCount };
    }

    const neighbors = getNeighbors(curr.c.r, curr.c.c, rows, cols);
    for (const n of neighbors) {
      const nKey = `${n.r},${n.c}`;
      if (!visited.has(nKey) && currentGrid[n.r][n.c].type !== 'wall') {
        const tentativeG = (gScore.get(key) ?? Infinity) + 1;
        
        if (tentativeG < (gScore.get(nKey) ?? Infinity)) {
          parent.set(nKey, curr.c);
          gScore.set(nKey, tentativeG);
          const f = tentativeG + manhattan(n, end);
          fScore.set(nKey, f);
          queue.push({ c: n, f });
          
          if (currentGrid[n.r][n.c].type !== 'end' && currentGrid[n.r][n.c].type !== 'start') {
            currentGrid[n.r][n.c].type = 'frontier';
            yield { grid: cloneGrid(currentGrid), visitedCount };
          }
        }
      }
    }
  }
}

export const pathfindingCodes = {
  bfs: `function bfs(start, end) {
  let queue = [start];
  let visited = new Set();
  visited.add(start);
  while (queue.length > 0) {
    let curr = queue.shift();
    if (curr === end) return buildPath();
    for (let neighbor of getNeighbors(curr)) {
      if (!visited.has(neighbor) && !isWall(neighbor)) {
        visited.add(neighbor);
        parent[neighbor] = curr;
        queue.push(neighbor);
      }
    }
  }
}`,
  dfs: `function dfs(start, end) {
  let stack = [start];
  let visited = new Set();
  while (stack.length > 0) {
    let curr = stack.pop();
    if (curr === end) return buildPath();
    if (!visited.has(curr)) {
      visited.add(curr);
      for (let neighbor of getNeighbors(curr)) {
        if (!visited.has(neighbor) && !isWall(neighbor)) {
          parent[neighbor] = curr;
          stack.push(neighbor);
        }
      }
    }
  }
}`,
  dijkstra: `function dijkstra(start, end) {
  let pq = new PriorityQueue(); // Min heap by distance
  distances[start] = 0;
  pq.push({ node: start, dist: 0 });
  while (!pq.isEmpty()) {
    let { node: curr } = pq.pop();
    if (visited.has(curr)) continue;
    visited.add(curr);
    if (curr === end) return buildPath();
    for (let neighbor of getNeighbors(curr)) {
      if (!isWall(neighbor)) {
        let alt = distances[curr] + 1;
        if (alt < distances[neighbor]) {
          distances[neighbor] = alt;
          parent[neighbor] = curr;
          pq.push({ node: neighbor, dist: alt });
        }
      }
    }
  }
}`,
  astar: `function astar(start, end) {
  let pq = new PriorityQueue(); // Min heap by f-score
  gScore[start] = 0;
  fScore[start] = heuristic(start, end);
  pq.push({ node: start, f: fScore[start] });
  while (!pq.isEmpty()) {
    let { node: curr } = pq.pop();
    if (visited.has(curr)) continue;
    visited.add(curr);
    if (curr === end) return buildPath();
    for (let neighbor of getNeighbors(curr)) {
      if (!isWall(neighbor)) {
        let tentativeG = gScore[curr] + 1;
        if (tentativeG < gScore[neighbor]) {
          parent[neighbor] = curr;
          gScore[neighbor] = tentativeG;
          fScore[neighbor] = tentativeG + heuristic(neighbor, end);
          pq.push({ node: neighbor, f: fScore[neighbor] });
        }
      }
    }
  }
}`
};
