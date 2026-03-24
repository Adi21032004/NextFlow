import { Handle, Position } from "reactflow";

export default function TextNode({ data }: any) {
  return (
    <div className="bg-[#1a1a1d] p-3 rounded-lg w-40 border border-zinc-700">
      
      <p className="text-xs text-zinc-400 mb-2">Text Node</p>

      <textarea
        className="w-full bg-[#0f0f11] text-sm p-1 rounded"
        placeholder="Enter text..."
      />
      <Handle
        type="source"
        position={Position.Right}  //we got a bug here where the target and source were not working 
        style={{ zIndex: 10 }}       // for the same not , it was because the text area was covering the handles
       />
        <Handle
        type="target"
        position={Position.Left}
        style={{ zIndex: 10 }}
        />
    </div>
  );
}