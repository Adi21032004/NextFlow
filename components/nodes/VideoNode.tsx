import { Handle, Position } from "reactflow";

export default function VideoNode() {
  return (
    <div className="bg-[#1a1a1d] p-3 rounded-lg w-44 border border-zinc-700">
      <p className="text-xs text-zinc-400 mb-2">Video</p>

      <input type="file" className="text-xs" />

      <Handle type="source" position={Position.Right} />
    </div>
  );
}