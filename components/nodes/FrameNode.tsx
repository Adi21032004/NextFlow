import { Handle, Position } from "reactflow";

export default function FrameNode() {
  return (
    <div className="bg-[#1a1a1d] p-3 rounded-lg w-52 border border-zinc-700">
      <p className="text-xs text-zinc-400 mb-2">Extract Frame</p>

      <input
        className="w-full bg-[#0f0f11] p-2 rounded text-sm"
        placeholder="Timestamp (sec)"
      />

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}