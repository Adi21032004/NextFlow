
import { prisma } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const body = await req.json();

  const workflow = await prisma.workflow.create({
    data: {
      name: body.name || "Untitled Workflow",
      userId,
      nodes: body.nodes || [],
      edges: body.edges || [],
    },
  });

  return Response.json(workflow);
}

export async function GET() {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const workflows = await prisma.workflow.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(workflows);
}


export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const body = await req.json();

  const updated = await prisma.workflow.update({
    where: { id: params.id },
    data: {
      nodes: body.nodes,
      edges: body.edges,
    },
  });

  return Response.json(updated);
}

