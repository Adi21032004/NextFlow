import { Show, UserButton } from "@clerk/nextjs";

export default function WorkflowPage() {
  return (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Workflow</h1>
      <p className="mt-2 text-zinc-500">Canvas coming soon.</p>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </main>
  )
}
