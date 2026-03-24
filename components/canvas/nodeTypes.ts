import TextNode from "@/components/nodes/TextNode";
import LLMNode from "@/components/nodes/LLMNode";
import ImageNode from "@/components/nodes/ImageNode";
import videoNode from "@/components/nodes/VideoNode";
import FrameNode from "@/components/nodes/FrameNode";
import cropNode from "@/components/nodes/CropNode";


export const nodeTypes = {
  text: TextNode,
  llm: LLMNode,
  image: ImageNode,
  video: videoNode,
  frame: FrameNode,
  crop: cropNode,
};