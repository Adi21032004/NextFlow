// app/api/runs/route.ts

import { prisma } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";


export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { workflowId, scope } = await req.json();

  const run = await prisma.workflowRun.create({
    data: {
      workflowId,
      userId,
      status: "pending",
      scope,
    },
  });

  return Response.json(run);
}

