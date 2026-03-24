import { Handle, Position } from "reactflow";

export default function CropNode() {
  return (
    <div className="bg-[#1a1a1d] p-3 rounded-lg w-52 border border-zinc-700">
      <p className="text-xs text-zinc-400 mb-2">Crop</p>

      <input placeholder="X %" className="input" />
      <input placeholder="Y %" className="input" />
      <input placeholder="Width %" className="input" />
      <input placeholder="Height %" className="input" />

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}