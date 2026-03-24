import { z } from "zod"; //helps with validation of the data

export const workflowSchema = z.object({
  name: z.string().optional(),
  nodes: z.any(),
  edges: z.any(),
});