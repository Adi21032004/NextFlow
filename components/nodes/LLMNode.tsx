import { Handle, Position } from "reactflow";

export default function LLMNode() {
  return (
    <div className="bg-[#1a1a1d] p-3 rounded-lg w-48 border border-zinc-700">
      
      <p className="text-xs text-zinc-400 mb-2">LLM Node</p>

      <input
        className="w-full bg-[#0f0f11] text-sm p-1 rounded mb-2"
        placeholder="Prompt..."
      />

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}