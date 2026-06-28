import { create } from 'zustand';

export type DSType = 'stack' | 'queue' | 'linkedlist' | 'bst';

interface StackState {
  items: number[];
  push: (val: number) => void;
  pop: () => void;
  clear: () => void;
}

interface QueueState {
  items: number[];
  enqueue: (val: number) => void;
  dequeue: () => void;
  clear: () => void;
}

interface LLNode {
  id: string;
  value: number;
  next: string | null;
}

interface LinkedListState {
  nodes: LLNode[];
  headId: string | null;
  append: (val: number) => void;
  deleteValue: (val: number) => void;
  clear: () => void;
}

interface TreeNode {
  id: string;
  value: number;
  left: string | null;
  right: string | null;
  x: number;
  y: number;
}

interface BSTState {
  nodes: Record<string, TreeNode>;
  rootId: string | null;
  insert: (val: number) => void;
  clear: () => void;
}

interface DataStructuresStore {
  activeTab: DSType;
  setActiveTab: (tab: DSType) => void;
  
  stack: StackState;
  queue: QueueState;
  linkedList: LinkedListState;
  bst: BSTState;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useDataStructuresStore = create<DataStructuresStore>((set, get) => ({
  activeTab: 'stack',
  setActiveTab: (tab) => set({ activeTab: tab }),

  stack: {
    items: [10, 20, 30],
    push: (val) => set((state) => ({ stack: { ...state.stack, items: [...state.stack.items, val] } })),
    pop: () => set((state) => {
      const newItems = [...state.stack.items];
      newItems.pop();
      return { stack: { ...state.stack, items: newItems } };
    }),
    clear: () => set((state) => ({ stack: { ...state.stack, items: [] } }))
  },

  queue: {
    items: [10, 20, 30],
    enqueue: (val) => set((state) => ({ queue: { ...state.queue, items: [...state.queue.items, val] } })),
    dequeue: () => set((state) => {
      const newItems = [...state.queue.items];
      newItems.shift();
      return { queue: { ...state.queue, items: newItems } };
    }),
    clear: () => set((state) => ({ queue: { ...state.queue, items: [] } }))
  },

  linkedList: {
    nodes: [
      { id: 'n1', value: 10, next: 'n2' },
      { id: 'n2', value: 20, next: 'n3' },
      { id: 'n3', value: 30, next: null }
    ],
    headId: 'n1',
    append: (val) => set((state) => {
      const id = generateId();
      const newNode = { id, value: val, next: null };
      const nodes = [...state.linkedList.nodes];
      
      if (nodes.length === 0) {
        return { linkedList: { ...state.linkedList, nodes: [newNode], headId: id } };
      }
      
      // Find tail
      let tailId = state.linkedList.headId;
      while (tailId) {
        const curr = nodes.find(n => n.id === tailId)!;
        if (!curr.next) {
          curr.next = id;
          break;
        }
        tailId = curr.next;
      }
      nodes.push(newNode);
      
      return { linkedList: { ...state.linkedList, nodes } };
    }),
    deleteValue: (val) => set((state) => {
      let nodes = [...state.linkedList.nodes].map(n => ({...n}));
      let headId = state.linkedList.headId;
      
      if (!headId) return state;

      let head = nodes.find(n => n.id === headId)!;
      if (head.value === val) {
        headId = head.next;
        nodes = nodes.filter(n => n.id !== head.id);
        return { linkedList: { ...state.linkedList, nodes, headId } };
      }

      let curr: LLNode | null = head;
      while (curr && curr.next) {
        const nextNode = nodes.find(n => n.id === curr!.next)!;
        if (nextNode.value === val) {
          curr.next = nextNode.next;
          nodes = nodes.filter(n => n.id !== nextNode.id);
          break;
        }
        curr = nextNode;
      }

      return { linkedList: { ...state.linkedList, nodes, headId } };
    }),
    clear: () => set((state) => ({ linkedList: { ...state.linkedList, nodes: [], headId: null } }))
  },

  bst: {
    nodes: {},
    rootId: null,
    insert: (val) => set((state) => {
      const id = generateId();
      const newNode: TreeNode = { id, value: val, left: null, right: null, x: 0, y: 0 };
      const nodes: Record<string, TreeNode> = { ...state.bst.nodes };

      if (!state.bst.rootId) {
        newNode.x = 400; // SVG width / 2
        newNode.y = 50;
        nodes[id] = newNode;
        return { bst: { ...state.bst, nodes, rootId: id } };
      }

      let currId: string | null = state.bst.rootId;
      let parentId: string | null = null;
      let isLeft = false;

      while (currId) {
        parentId = currId;
        const curr: TreeNode = nodes[currId];
        if (val < curr.value) {
          isLeft = true;
          currId = curr.left;
        } else {
          isLeft = false;
          currId = curr.right;
        }
      }

      if (parentId) {
        const parent = nodes[parentId];
        // Calculate basic layout coordinates (very naive approach for simple visualizer)
        const depth = parent.y / 60;
        const offset = 200 / Math.pow(2, depth);
        newNode.x = isLeft ? parent.x - offset : parent.x + offset;
        newNode.y = parent.y + 60;
        
        if (isLeft) parent.left = id;
        else parent.right = id;
      }
      
      nodes[id] = newNode;
      return { bst: { ...state.bst, nodes } };
    }),
    clear: () => set((state) => ({ bst: { ...state.bst, nodes: {}, rootId: null } }))
  }
}));
