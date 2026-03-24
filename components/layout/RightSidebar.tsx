import { CheckCircle2, XCircle, Clock, RotateCcw, ChevronDown } from "lucide-react";

type RunStatus = "success" | "failed" | "running";

interface WorkflowRun {
  id: string;
  runId: string;
  timestamp: string;
  duration: string;
  status: RunStatus;
  nodes: number;
}

const SAMPLE_RUNS: WorkflowRun[] = [
  {
    id: "1",
    runId: "Run #128",
    timestamp: "Today, 2:41 PM",
    duration: "3.2s",
    status: "success",
    nodes: 5,
  },
  {
    id: "2",
    runId: "Run #127",
    timestamp: "Today, 1:17 PM",
    duration: "7.8s",
    status: "failed",
    nodes: 7,
  },
  {
    id: "3",
    runId: "Run #126",
    timestamp: "Today, 11:04 AM",
    duration: "2.1s",
    status: "success",
    nodes: 4,
  },
  {
    id: "4",
    runId: "Run #125",
    timestamp: "Yesterday, 6:30 PM",
    duration: "5.5s",
    status: "success",
    nodes: 6,
  },
  {
    id: "5",
    runId: "Run #124",
    timestamp: "Yesterday, 3:12 PM",
    duration: "—",
    status: "failed",
    nodes: 3,
  },
  {
    id: "6",
    runId: "Run #123",
    timestamp: "Mar 20, 9:00 AM",
    duration: "1.9s",
    status: "success",
    nodes: 4,
  },
];

const STATUS_CONFIG: Record<
  RunStatus,
  { icon: typeof CheckCircle2; color: string; bg: string; label: string }
> = {
  success: {
    icon: CheckCircle2,
    color: "#4ade80",
    bg: "#4ade8012",
    label: "Success",
  },
  failed: {
    icon: XCircle,
    color: "#f87171",
    bg: "#f8717112",
    label: "Failed",
  },
  running: {
    icon: RotateCcw,
    color: "#fbbf24",
    bg: "#fbbf2412",
    label: "Running",
  },
};

export default function RightSidebar() {
  return (
    <aside
      className="flex flex-col h-full border-l border-zinc-800 flex-shrink-0"
      style={{ width: 280, background: "#111113" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-5 pb-3">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "#4b4b55", fontFamily: "'DM Mono', monospace" }}
        >
          Workflow History
        </p>
        <button
          className="flex items-center gap-1 transition-colors duration-150"
          style={{ color: "#3f3f46" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#71717a")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#3f3f46")}
        >
          <RotateCcw size={11} strokeWidth={2} />
        </button>
      </div>

      {/* Divider */}
      <div className="mx-4 mb-3 h-px bg-zinc-800/60" />

      {/* Filter row */}
      <div className="flex items-center gap-2 px-3 mb-3">
        {(["All", "Success", "Failed"] as const).map((label, i) => (
          <button
            key={label}
            className="text-[11px] px-2.5 py-1 rounded-md transition-all duration-150"
            style={{
              background: i === 0 ? "#1e1e22" : "transparent",
              color: i === 0 ? "#a1a1aa" : "#3f3f46",
              border: i === 0 ? "1px solid #2a2a30" : "1px solid transparent",
            }}
            onMouseEnter={(e) => {
              if (i !== 0) e.currentTarget.style.color = "#71717a";
            }}
            onMouseLeave={(e) => {
              if (i !== 0) e.currentTarget.style.color = "#3f3f46";
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Run list */}
      <div className="flex flex-col gap-1.5 px-3 overflow-y-auto flex-1">
        {SAMPLE_RUNS.map((run) => {
          const cfg = STATUS_CONFIG[run.status];
          const StatusIcon = cfg.icon;

          return (
            <div
              key={run.id}
              className="group relative flex flex-col gap-2 px-3 py-3 rounded-lg cursor-pointer transition-all duration-200"
              style={{ background: "#1a1a1d" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#222226")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#1a1a1d")
              }
            >
              {/* Top row */}
              <div className="flex items-center justify-between">
                <span
                  className="text-[13px] font-medium"
                  style={{ color: "#d4d4d8" }}
                >
                  {run.runId}
                </span>

                {/* Status badge */}
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ background: cfg.bg }}
                >
                  <StatusIcon size={10} style={{ color: cfg.color }} strokeWidth={2.5} />
                  <span
                    className="text-[10px] font-semibold"
                    style={{ color: cfg.color }}
                  >
                    {cfg.label}
                  </span>
                </div>
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Clock size={10} style={{ color: "#3f3f46" }} strokeWidth={1.8} />
                  <span
                    className="text-[11px]"
                    style={{ color: "#52525b" }}
                  >
                    {run.timestamp}
                  </span>
                </div>
                <span style={{ color: "#2a2a2a" }}>·</span>
                <span className="text-[11px]" style={{ color: "#52525b" }}>
                  {run.nodes} nodes
                </span>
                <span style={{ color: "#2a2a2a" }}>·</span>
                <span className="text-[11px]" style={{ color: "#52525b" }}>
                  {run.duration}
                </span>
              </div>

              {/* Hover expand hint */}
              <ChevronDown
                size={12}
                className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-30 transition-opacity duration-200"
                style={{ color: "#a1a1aa" }}
              />
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-4 mt-auto">
        <div
          className="flex items-center justify-between rounded-lg px-3 py-2.5 border border-zinc-800/80"
          style={{ background: "#16161a" }}
        >
          <span className="text-[11px]" style={{ color: "#3f3f46" }}>
            6 total runs
          </span>
          <span className="text-[11px]" style={{ color: "#3f3f46" }}>
            4 passed · 2 failed
          </span>
        </div>
      </div>
    </aside>
  );
}
