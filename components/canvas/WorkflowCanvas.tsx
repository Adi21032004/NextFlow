"use client";

import {
  MousePointer2,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from "lucide-react";

import ReactFlow, {
  Background,
  MiniMap,
  useReactFlow,
  Controls,
} from "reactflow";
import "reactflow/dist/style.css";

import { useWorkflowStore } from "@/lib/store/workflow-store";
import { nodeTypes } from "./nodeTypes";

// function CanvasControls() {
//   const { zoomIn, zoomOut, fitView } = useReactFlow();

//   const controls = [
//     { icon: ZoomIn, action: zoomIn, label: "Zoom in" },
//     { icon: ZoomOut, action: zoomOut, label: "Zoom out" },
//     { icon: Maximize2, action: fitView, label: "Fit view" },
//   ];

//   return (
//     <div className=" absolute bottom-5 right-5 z-10 flex flex-col gap-1.5">
//       {controls.map(({ icon: Icon, action, label }) => (
//         <button
//           key={label}
//           onClick={() => action()}
//           className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150"
//           style={{
//             background: "#1a1a1d",
//             border: "1px solid #2a2a30",
//             color: "#52525b",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.background = "#222226";
//             e.currentTarget.style.color = "#a1a1aa";
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.background = "#1a1a1d";
//             e.currentTarget.style.color = "#52525b";
//           }}
//         >
//           <Icon size={14} strokeWidth={1.8} />
//         </button>
//       ))}
//     </div>
//   );
// }

export default function WorkflowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useWorkflowStore();

  return (
    <div
      className="relative flex-1 h-full overflow-hidden"
      style={{
        background: "#0f0f11",
        backgroundImage:
          "radial-gradient(circle, #ffffff08 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* React Flow Layer */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Background gap={24} size={1} color="#2a2a30" />
        {/* <MiniMap /> */}
        {/* <CanvasControls /> */}
        <Controls />
      </ReactFlow>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 80% at 50% 50%, transparent 40%, #0a0a0c 100%)",
        }}
      />

      {/* Top-left label */}
      <div className="absolute top-4 left-4 z-10">
        <span
          className="text-[10px] font-medium uppercase tracking-[0.16em]"
          style={{ color: "#2a2a30", fontFamily: "'DM Mono', monospace" }}
        >
          Workflow · Untitled
        </span>
      </div>

      {/* EMPTY STATE */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-4">
            <div
              className="flex flex-col items-center justify-center gap-3 w-72 h-44 rounded-2xl"
              style={{
                border: "1.5px dashed #2a2a30",
                background: "#0f0f1180",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: "#1a1a1d",
                  border: "1px solid #2a2a30",
                }}
              >
                <MousePointer2
                  size={18}
                  style={{ color: "#3f3f46" }}
                  strokeWidth={1.5}
                />
              </div>

              <div className="flex flex-col items-center gap-1">
                <p
                  className="text-[13px] font-medium"
                  style={{ color: "#3f3f46" }}
                >
                  Canvas Area
                </p>
                <p className="text-[11px]" style={{ color: "#2a2a30" }}>
                  Add nodes from the left panel
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {["⌘ + Scroll to zoom", "Space + Drag to pan"].map((hint) => (
                <span
                  key={hint}
                  className="text-[10px] px-2.5 py-1 rounded-md"
                  style={{
                    color: "#2e2e34",
                    background: "#131316",
                    border: "1px solid #1e1e22",
                    fontFamily: "'DM Mono', monospace",
                  }}
                >
                  {hint}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Zoom Indicator (static for now) */}
      <div className="absolute bottom-5 left-5 z-10">
        <span
          className="text-[11px] tabular-nums"
          style={{
            color: "#2e2e34",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          100%
        </span>
      </div>
    </div>
  );
}