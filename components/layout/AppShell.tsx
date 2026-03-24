"use client";

import { useState } from "react";
import LeftSidebar from "./LeftSidebar";
import RightSidebar from "./RightSidebar";
import WorkflowCanvas from "../canvas/WorkflowCanvas";
import {
  Play,
  Save,
  Share2,
  Settings,
  ChevronDown,
  Zap,
} from "lucide-react";

function NextFlowLogo({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="nf-shell-grad"
          x1="0"
          y1="0"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <polygon
        points="16,2 28,9 28,23 16,30 4,23 4,9"
        stroke="url(#nf-shell-grad)"
        strokeWidth="1.5"
        fill="none"
      />
      <polyline
        points="10,22 10,10 16,18 22,10 22,22"
        stroke="url(#nf-shell-grad)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="1.5" fill="url(#nf-shell-grad)" />
    </svg>
  );
}

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div
      className="flex flex-col h-screen w-screen overflow-hidden"
      style={{ background: "#0f0f11" }}
    >
      {/* ── TOP NAV ── */}
      <header
        className="flex items-center justify-between px-4 flex-shrink-0 border-b border-zinc-800"
        style={{ height: 48, background: "#111113" }}
      >
        {/* Left: logo + workflow name */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <NextFlowLogo size={20} />
            <span
              className="text-[13px] font-semibold tracking-tight"
              style={{ color: "#d4d4d8", fontFamily: "'DM Sans', sans-serif" }}
            >
              NextFlow
            </span>
          </div>

          <div className="w-px h-4 mx-1" style={{ background: "#2a2a30" }} />

          <button
            className="flex items-center gap-1.5 px-2 py-1 rounded-md transition-all duration-150"
            style={{ color: "#71717a" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#1a1a1d")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <Zap size={12} strokeWidth={2} style={{ color: "#52525b" }} />
            <span
              className="text-[12px] font-medium"
              style={{ color: "#a1a1aa" }}
            >
              Untitled Workflow
            </span>
            <ChevronDown size={11} strokeWidth={2} style={{ color: "#3f3f46" }} />
          </button>
        </div>

        {/* Center: status pill */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            style={{ background: "#16161a", border: "1px solid #2a2a30" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#3f3f46" }}
            />
            <span
              className="text-[11px]"
              style={{ color: "#52525b", fontFamily: "'DM Mono', monospace" }}
            >
              idle
            </span>
          </div>
        </div>

        {/* Right: action buttons */}
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150"
            style={{ background: "transparent", color: "#52525b", border: "1px solid transparent" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1d";
              (e.currentTarget as HTMLButtonElement).style.color = "#a1a1aa";
              (e.currentTarget as HTMLButtonElement).style.border = "1px solid #2a2a30";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#52525b";
              (e.currentTarget as HTMLButtonElement).style.border = "1px solid transparent";
            }}
          >
            <Settings size={13} strokeWidth={1.8} />
          </button>

          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150"
            style={{ background: "transparent", color: "#52525b", border: "1px solid transparent" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1d";
              (e.currentTarget as HTMLButtonElement).style.color = "#a1a1aa";
              (e.currentTarget as HTMLButtonElement).style.border = "1px solid #2a2a30";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#52525b";
              (e.currentTarget as HTMLButtonElement).style.border = "1px solid transparent";
            }}
          >
            <Share2 size={13} strokeWidth={1.8} />
            <span>Share</span>
          </button>

          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all duration-150"
            style={{ background: "#1a1a1d", color: "#a1a1aa", border: "1px solid #2a2a30" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#222226";
              (e.currentTarget as HTMLButtonElement).style.color = "#d4d4d8";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1d";
              (e.currentTarget as HTMLButtonElement).style.color = "#a1a1aa";
            }}
          >
            <Save size={13} strokeWidth={1.8} />
            <span>Save</span>
          </button>

          <button
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-all duration-150"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
              color: "#e4e4f0",
              boxShadow: "0 2px 12px #7c3aed30",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "linear-gradient(135deg, #8b5cf6, #7c3aed)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 20px #7c3aed50";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "linear-gradient(135deg, #7c3aed, #6d28d9)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 12px #7c3aed30";
            }}
          >
            <Play size={12} strokeWidth={2.5} fill="currentColor" />
            <span>Run</span>
          </button>
        </div>
      </header>

      {/* ── BODY ── */}
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar open={sidebarOpen} onToggle={() => setSidebarOpen((v) => !v)} />
        <WorkflowCanvas />
        <RightSidebar />
      </div>
    </div>
  );
}