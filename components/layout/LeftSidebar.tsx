
import {
    Type,
    ImageUp,
    VideoIcon,
    BrainCircuit,
    Crop,
    Film,
    ChevronRight,
    PanelLeftClose,
    PanelLeftOpen,
  } from "lucide-react";
  import { Show, UserButton } from "@clerk/nextjs";
  import { useWorkflowStore } from "@/lib/store/workflow-store";


  const NODE_BUTTONS = [
    {
      id: "text-node",
      label: "Text Node",
      description: "Add a text prompt",
      icon: Type,
      accent: "#a78bfa",
    },
    {
      id: "upload-image",
      label: "Upload Image",
      description: "Import image asset",
      icon: ImageUp,
      accent: "#38bdf8",
    },
    {
      id: "upload-video",
      label: "Upload Video",
      description: "Import video asset",
      icon: VideoIcon,
      accent: "#fb7185",
    },
    {
      id: "llm-node",
      label: "LLM Node",
      description: "Connect a language model",
      icon: BrainCircuit,
      accent: "#34d399",
    },
    {
      id: "crop-image",
      label: "Crop Image",
      description: "Trim and resize image",
      icon: Crop,
      accent: "#fbbf24",
    },
    {
      id: "extract-frame",
      label: "Extract Frame",
      description: "Pull frame from video",
      icon: Film,
      accent: "#818cf8",
    },
  ] as const;

  const NODE_TYPE_MAP: Record<string, string> = {
    "text-node": "text",
    "upload-image": "image",
    "upload-video": "video",
    "llm-node": "llm",
    "crop-image": "crop",
    "extract-frame": "frame",
  };
  
  interface LeftSidebarProps {
    open: boolean;
    onToggle: () => void;
  }
  
  export default function LeftSidebar({ open, onToggle }: LeftSidebarProps) {
    const addNode = useWorkflowStore((s) => s.addNode);

    return (
      <aside
        className="relative flex flex-col h-full border-r border-zinc-800 flex-shrink-0 overflow-hidden"
        style={{
          width: open ? 256 : 56,
          background: "#111113",
          transition: "width 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* ── HEADER ROW: label + toggle ── */}
        <div
          className="flex items-center flex-shrink-0 px-3 pt-4 pb-3"
          style={{ minHeight: 44 }}
        >
          {/* Label — hidden when collapsed */}
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.18em] flex-1 overflow-hidden whitespace-nowrap"
            style={{
              color: "#4b4b55",
              fontFamily: "'DM Mono', monospace",
              opacity: open ? 1 : 0,
              transition: "opacity 0.15s ease",
            }}
          >
            Quick Access
          </p>
  
          {/* Toggle button */}
          <button
            onClick={onToggle}
            title={open ? "Collapse sidebar" : "Expand sidebar"}
            className="flex items-center justify-center w-7 h-7 rounded-md flex-shrink-0 transition-all duration-150"
            style={{
              background: "transparent",
              color: "#3f3f46",
              marginLeft: open ? 4 : "auto",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#1e1e22";
              (e.currentTarget as HTMLButtonElement).style.color = "#71717a";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#3f3f46";
            }}
          >
            {open ? (
              <PanelLeftClose size={15} strokeWidth={1.8} />
            ) : (
              <PanelLeftOpen size={15} strokeWidth={1.8} />
            )}
          </button>
        </div>
  
        {/* Divider */}
        <div className="mx-3 mb-3 h-px bg-zinc-800/60 flex-shrink-0" />
  
        {/* ── NODE BUTTONS ── */}
        <div className="flex flex-col gap-1.5 px-2 overflow-y-auto flex-1">
          {NODE_BUTTONS.map(({ id, label, description, icon: Icon, accent }) => (
            <button
              key={id}
              onClick={() => addNode(NODE_TYPE_MAP[id])}
              title={!open ? label : undefined}
              className="group relative flex items-center gap-3 w-full rounded-lg text-left transition-all duration-200"
              style={{
                background: "#1a1a1d",
                padding: open ? "10px 12px" : "10px 0",
                justifyContent: open ? "flex-start" : "center",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#222226")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#1a1a1d")
              }
            >
              {/* Accent bar — only in expanded mode */}
              {open && (
                <div
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: accent }}
                />
              )}
  
              {/* Icon container */}
              <div
                className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 transition-all duration-200"
                style={{
                  background: `${accent}14`,
                  border: `1px solid ${accent}22`,
                }}
              >
                <Icon size={15} style={{ color: accent }} strokeWidth={1.8} />
              </div>
  
              {/* Text — hidden when collapsed */}
              {open && (
                <div
                  className="flex flex-col min-w-0 overflow-hidden"
                  style={{
                    opacity: open ? 1 : 0,
                    transition: "opacity 0.1s ease",
                  }}
                >
                  <span
                    className="text-[13px] font-medium leading-tight whitespace-nowrap"
                    style={{ color: "#d4d4d8" }}
                  >
                    {label}
                  </span>
                  <span
                    className="text-[11px] leading-tight mt-0.5 truncate"
                    style={{ color: "#52525b" }}
                  >
                    {description}
                  </span>
                </div>
              )}
  
              {/* Arrow — only when expanded */}
              {open && (
                <ChevronRight
                  size={13}
                  className="ml-auto opacity-0 group-hover:opacity-40 transition-opacity duration-200 flex-shrink-0"
                  style={{ color: "#a1a1aa" }}
                />
              )}
            </button>
          ))}
        </div>
  
        {/* ── FOOTER: drag hint + auth ── */}
        <div className="px-2 py-3 mt-auto flex-shrink-0 flex flex-col gap-2">
  
          {/* Drag hint — only in expanded mode */}
          {open && (
            <div
              className="rounded-lg px-3 py-2.5 border border-zinc-800/80"
              style={{ background: "#16161a" }}
            >
              <p
                className="text-[11px] leading-relaxed"
                style={{ color: "#3f3f46" }}
              >
                Drag nodes onto the canvas or click to add at center.
              </p>
            </div>
          )}
  
          {/* Divider above auth */}
          <div className="h-px bg-zinc-800/60" />
  
          {/* ── AUTH: show UserButton only when signed in ── */}
          <Show when="signed-in">
            <div
              className="flex items-center rounded-lg transition-all duration-200"
              style={{
                gap: open ? 10 : 0,
                padding: open ? "8px 10px" : "8px 0",
                justifyContent: open ? "flex-start" : "center",
                background: "#16161a",
                border: "1px solid #1e1e22",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background = "#1e1e22")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background = "#16161a")
              }
            >
              {/* Clerk UserButton — avatar + dropdown menu */}
              <div className="flex-shrink-0">
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-6 h-6",
                      userButtonTrigger: "focus:shadow-none",
                    },
                  }}
                />
              </div>
  
              {/* Label — visible only when sidebar is expanded */}
              {open && (
                <div className="flex flex-col min-w-0 overflow-hidden">
                  <span
                    className="text-[12px] font-medium leading-tight truncate"
                    style={{ color: "#a1a1aa" }}
                  >
                    My Account
                  </span>
                  <span
                    className="text-[10px] leading-tight mt-0.5"
                    style={{ color: "#3f3f46" }}
                  >
                    Manage profile & billing
                  </span>
                </div>
              )}
  
              {/* Online dot — visible only when expanded */}
              {open && (
                <div className="ml-auto flex-shrink-0">
                  <span
                    className="block w-1.5 h-1.5 rounded-full"
                    style={{ background: "#4ade80" }}
                  />
                </div>
              )}
            </div>
          </Show>
        </div>
      </aside>
    );
  }