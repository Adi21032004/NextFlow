import { create } from "zustand";
import {
  Node,
  Edge,
  addEdge,
  Connection,
  applyNodeChanges,
  applyEdgeChanges,
} from "reactflow";

type WorkflowState = {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;

  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;

  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: Connection) => void;

  addNode: (type: string) => void;
  setSelectedNode: (node: Node | null) => void;
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    }),

  onEdgesChange: (changes) =>
    set({
      edges: applyEdgeChanges(changes, get().edges),
    }),

    onConnect: (connection) =>
        set((state) => ({
          edges: addEdge(connection, state.edges),
        })),

  addNode: (type) => {
    const newNode: Node = {
      id: crypto.randomUUID(),
      type,
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400,
      },
      data: { label: type },
    };

    set({
      nodes: [...get().nodes, newNode],
    });
  },

  setSelectedNode: (node) => set({ selectedNode: node }),
}));