import { ArrayItem, SortStep } from '@/types';

function cloneArray(arr: ArrayItem[]): ArrayItem[] {
  return arr.map(item => ({ ...item }));
}

export function* bubbleSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const n = arr.length;
  const sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: cloneArray(arr), comparingIndices: [j, j + 1], swappedIndices: [], sortedIndices: [...sortedIndices] };
      
      if (arr[j].value > arr[j + 1].value) {
        // Swap
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        yield { array: cloneArray(arr), comparingIndices: [j, j + 1], swappedIndices: [j, j + 1], sortedIndices: [...sortedIndices] };
      }
    }
    sortedIndices.push(n - i - 1);
    yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
  }
}

export function* selectionSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const n = arr.length;
  const sortedIndices: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield { array: cloneArray(arr), comparingIndices: [minIdx, j], swappedIndices: [], sortedIndices: [...sortedIndices] };
      if (arr[j].value < arr[minIdx].value) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
      yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [i, minIdx], sortedIndices: [...sortedIndices] };
    }
    sortedIndices.push(i);
    yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
  }
  sortedIndices.push(n - 1);
  yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
}

export function* insertionSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const n = arr.length;
  const sortedIndices: number[] = [];

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    
    yield { array: cloneArray(arr), comparingIndices: [i, j], swappedIndices: [], sortedIndices: [...sortedIndices] };

    while (j >= 0 && arr[j].value > key.value) {
      arr[j + 1] = arr[j];
      yield { array: cloneArray(arr), comparingIndices: [j, j + 1], swappedIndices: [j, j + 1], sortedIndices: [...sortedIndices] };
      j = j - 1;
    }
    arr[j + 1] = key;
    yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [j + 1], sortedIndices: [...sortedIndices] };
  }
  for (let i = 0; i < n; i++) sortedIndices.push(i);
  yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
}

export function* mergeSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const sortedIndices: number[] = [];
  
  function* mergeSortHelper(start: number, end: number): Generator<SortStep, void, unknown> {
    if (start >= end) return;
    
    const mid = Math.floor((start + end) / 2);
    yield* mergeSortHelper(start, mid);
    yield* mergeSortHelper(mid + 1, end);
    yield* merge(start, mid, end);
  }

  function* merge(start: number, mid: number, end: number): Generator<SortStep, void, unknown> {
    let left = start;
    let right = mid + 1;
    
    while (left <= mid && right <= end) {
      yield { array: cloneArray(arr), comparingIndices: [left, right], swappedIndices: [], sortedIndices: [...sortedIndices] };
      
      if (arr[left].value <= arr[right].value) {
        left++;
      } else {
        const temp = arr[right];
        for (let i = right; i > left; i--) {
          arr[i] = arr[i - 1];
        }
        arr[left] = temp;
        
        yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [left, right], sortedIndices: [...sortedIndices] };
        
        left++;
        mid++;
        right++;
      }
    }
  }

  yield* mergeSortHelper(0, arr.length - 1);
  for (let i = 0; i < arr.length; i++) sortedIndices.push(i);
  yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
}

export function* quickSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const sortedIndices: number[] = [];

  function* quickSortHelper(low: number, high: number): Generator<SortStep, void, unknown> {
    if (low < high) {
      const pi = yield* partition(low, high);
      sortedIndices.push(pi);
      yield* quickSortHelper(low, pi - 1);
      yield* quickSortHelper(pi + 1, high);
    } else if (low === high) {
      sortedIndices.push(low);
    }
  }

  function* partition(low: number, high: number): Generator<SortStep, number, unknown> {
    const pivot = arr[high].value;
    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield { array: cloneArray(arr), comparingIndices: [j, high], swappedIndices: [], sortedIndices: [...sortedIndices] };
      if (arr[j].value < pivot) {
        i++;
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [i, j], sortedIndices: [...sortedIndices] };
      }
    }
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [i + 1, high], sortedIndices: [...sortedIndices] };
    return i + 1;
  }

  yield* quickSortHelper(0, arr.length - 1);
  for(let i=0; i<arr.length; i++) if(!sortedIndices.includes(i)) sortedIndices.push(i);
  yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
}

export function* heapSort(array: ArrayItem[]): Generator<SortStep, void, unknown> {
  const arr = cloneArray(array);
  const n = arr.length;
  const sortedIndices: number[] = [];

  function* heapify(n: number, i: number): Generator<SortStep, void, unknown> {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      yield { array: cloneArray(arr), comparingIndices: [left, largest], swappedIndices: [], sortedIndices: [...sortedIndices] };
      if (arr[left].value > arr[largest].value) largest = left;
    }

    if (right < n) {
      yield { array: cloneArray(arr), comparingIndices: [right, largest], swappedIndices: [], sortedIndices: [...sortedIndices] };
      if (arr[right].value > arr[largest].value) largest = right;
    }

    if (largest !== i) {
      const temp = arr[i];
      arr[i] = arr[largest];
      arr[largest] = temp;
      yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [i, largest], sortedIndices: [...sortedIndices] };
      yield* heapify(n, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [0, i], sortedIndices: [...sortedIndices] };
    sortedIndices.push(i);
    yield* heapify(i, 0);
  }
  sortedIndices.push(0);
  yield { array: cloneArray(arr), comparingIndices: [], swappedIndices: [], sortedIndices: [...sortedIndices] };
}

export const sortingCodes = {
  bubble: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
}`,
  selection: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      let temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;
    }
  }
}`,
  insertion: `function insertionSort(arr) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
}`,
  merge: `function mergeSort(arr, left, right) {
  if (left >= right) return;
  const mid = Math.floor((left + right) / 2);
  mergeSort(arr, left, mid);
  mergeSort(arr, mid + 1, right);
  merge(arr, left, mid, right);
}`,
  quick: `function quickSort(arr, low, high) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`,
  heap: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  for (let i = n - 1; i > 0; i--) {
    let temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;
    heapify(arr, i, 0);
  }
}`
};
