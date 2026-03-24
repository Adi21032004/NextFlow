// app/api/test/route.ts

import { prisma } from "@/lib/db";

export async function GET() {
  const workflows = await prisma.workflow.findMany();
  return Response.json(workflows);
}