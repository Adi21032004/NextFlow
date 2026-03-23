"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

// ── NextFlow custom logo ──
function NextFlowLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="8" fill="url(#nf-grad)" />
      <path
        d="M18.5 5L9 17.5H15.5L13.5 27L23 14.5H16.5L18.5 5Z"
        fill="white"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="nf-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const TOOLS = [
  {
    label: "Generate",
    description: "Text to image with the world's best AI models",
    icon: "✦",
    gradient: "from-violet-900/60 via-purple-800/40 to-black",
    accent: "#a78bfa",
    img: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80&auto=format&fit=crop",
  },
  {
    label: "Edit",
    description: "Inpaint, outpaint, and retouch with AI",
    icon: "⬡",
    gradient: "from-sky-900/60 via-blue-800/40 to-black",
    accent: "#38bdf8",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80&auto=format&fit=crop",
  },
  {
    label: "Enhance",
    description: "Upscale and restore any image to 4K",
    icon: "◈",
    gradient: "from-emerald-900/60 via-teal-800/40 to-black",
    accent: "#34d399",
    img: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&q=80&auto=format&fit=crop",
  },
  {
    label: "Video",
    description: "Animate your creations with AI video",
    icon: "▷",
    gradient: "from-rose-900/60 via-pink-800/40 to-black",
    accent: "#fb7185",
    img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=600&q=80&auto=format&fit=crop",
  },
  {
    label: "Real-time",
    description: "Paint and watch AI respond instantly",
    icon: "⟳",
    gradient: "from-amber-900/60 via-orange-800/40 to-black",
    accent: "#fbbf24",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop",
  },
  {
    label: "Train",
    description: "Fine-tune models on your own style",
    icon: "⬟",
    gradient: "from-indigo-900/60 via-violet-800/40 to-black",
    accent: "#818cf8",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80&auto=format&fit=crop",
  },
];

const MARQUEE_ITEMS = [
  "Real-time Generation",
  "AI Video",
  "4K Upscaling",
  "Inpainting",
  "Style Transfer",
  "Fine-tuning",
  "Flux Models",
  "Canvas Tools",
  "Batch Processing",
  "API Access",
];

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=400&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=400&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504333638930-c8787321eee0?w=400&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=400&q=80&auto=format&fit=crop",
];

const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80&auto=format&fit=crop", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&q=80&auto=format&fit=crop", span: "" },
  { src: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=500&q=80&auto=format&fit=crop", span: "" },
  { src: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=500&q=80&auto=format&fit=crop", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80&auto=format&fit=crop", span: "" },
  { src: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=500&q=80&auto=format&fit=crop", span: "" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; }
        .font-display { font-family: 'Syne', sans-serif; }
        .font-body { font-family: 'DM Sans', sans-serif; }

        .grain::after {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 100;
          opacity: 0.35;
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 28s linear infinite;
          display: flex;
          width: max-content;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(0.5deg); }
          66% { transform: translateY(-4px) rotate(-0.3deg); }
        }
        .float { animation: float 7s ease-in-out infinite; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.7s ease forwards; }
        .delay-1 { animation-delay: 0.1s; opacity: 0; }
        .delay-2 { animation-delay: 0.25s; opacity: 0; }
        .delay-3 { animation-delay: 0.4s; opacity: 0; }
        .delay-4 { animation-delay: 0.55s; opacity: 0; }

        .card-hover {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }
        .card-hover:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 24px 60px rgba(0,0,0,0.6);
        }

        .glow-btn {
          position: relative;
          overflow: hidden;
        }
        .glow-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .glow-btn:hover::before { opacity: 1; }

        .nav-blur {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .mesh-bg {
          background:
            radial-gradient(ellipse 80% 60% at 20% 0%, rgba(124,58,237,0.14) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 20%, rgba(37,99,235,0.09) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 50% 100%, rgba(251,113,133,0.06) 0%, transparent 60%),
            #080808;
        }

        .logo-glow {
          filter: drop-shadow(0 0 8px rgba(124,58,237,0.5));
        }
      `}</style>

      <div className="grain" />

      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur ${
          scrolled ? "border-b border-white/[0.06] bg-[#080808]/80" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="logo-glow group-hover:scale-105 transition-transform duration-200">
              <NextFlowLogo size={30} />
            </div>
            <span className="font-display font-700 text-[17px] tracking-tight text-white">
              Next<span className="text-violet-400">Flow</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {["Features", "Pricing", "Enterprise", "Blog", "Changelog"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-body text-sm text-white/50 hover:text-white/90 px-3.5 py-2 rounded-lg hover:bg-white/[0.05] transition-all duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <SignInButton forceRedirectUrl="/workflow">
              <button className="text-white/60 hover:text-white px-3 py-2 text-sm">
                Sign in
              </button>
            </SignInButton>
            <SignUpButton forceRedirectUrl="/workflow">
              <button className="glow-btn font-body text-sm font-medium bg-gradient-to-r from-violet-600 to-blue-600 text-white px-4 py-2 rounded-full hover:from-violet-500 hover:to-blue-500 transition-all duration-200">
                Get started free
              </button>
            </SignUpButton>
           
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="mesh-bg relative min-h-screen flex flex-col items-center justify-center pt-16" ref={heroRef}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-500/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
          <div className="fade-up delay-1 mb-8 inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 bg-white/[0.04] text-xs font-body text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Now with Flux Pro &amp; real-time video generation
          </div>

          <h1 className="fade-up delay-2 font-display font-800 text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.03em] text-white mb-6">
            Create with
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-pink-300 to-blue-400 bg-clip-text text-transparent">
              the world&apos;s best
            </span>
            <br />
            creative AI
          </h1>

          <p className="fade-up delay-3 font-body font-300 text-white/45 text-lg leading-relaxed max-w-xl mb-10">
            Generate, edit, and enhance images and videos using powerful AI models. Start for free — no credit card needed.
          </p>

          <div className="fade-up delay-4 flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/workflow"
              className="glow-btn font-body font-medium text-sm bg-gradient-to-r from-violet-600 to-blue-600 text-white px-7 py-3.5 rounded-full hover:from-violet-500 hover:to-blue-500 transition-all duration-200 w-full sm:w-auto text-center"
            >
              Start creating for free
            </Link>
            <Link
              href="/workflow"
              className="font-body font-medium text-sm border border-white/10 text-white/70 px-7 py-3.5 rounded-full hover:border-white/25 hover:text-white hover:bg-white/[0.04] transition-all duration-200 w-full sm:w-auto text-center"
            >
              Watch demo ↗
            </Link>
          </div>

          <p className="font-body text-xs text-white/25 mt-5">
            Trusted by 2M+ creators worldwide
          </p>
        </div>

        <div className="relative z-10 mt-16 w-full max-w-6xl mx-auto px-6">
          <div className="float grid grid-cols-3 md:grid-cols-6 gap-2.5">
            {HERO_IMAGES.map((src, i) => (
              <div
                key={i}
                className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/[0.07]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="border-y border-white/[0.05] py-4 overflow-hidden bg-[#080808]">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="font-display font-600 text-sm text-white/20 mx-8 whitespace-nowrap uppercase tracking-widest">
              {item}
              <span className="ml-8 text-white/10">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── TOOLS SECTION ── */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-white/30 mb-4">Everything you need</p>
          <h2 className="font-display font-700 text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight text-white">
            One suite. Infinite creativity.
          </h2>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {TOOLS.map((tool, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`font-body text-sm px-5 py-2.5 rounded-full border transition-all duration-200 ${
                activeTab === i
                  ? "border-violet-500/40 bg-violet-500/10 text-violet-300"
                  : "border-white/[0.06] text-white/40 hover:text-white/70 hover:border-white/10"
              }`}
            >
              {tool.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div
              className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-2xl mb-6"
              style={{ color: TOOLS[activeTab].accent, background: `${TOOLS[activeTab].accent}15` }}
            >
              {TOOLS[activeTab].icon}
            </div>
            <h3 className="font-display font-700 text-4xl text-white mb-4">{TOOLS[activeTab].label}</h3>
            <p className="font-body text-white/50 text-lg leading-relaxed mb-8">{TOOLS[activeTab].description}</p>
            <Link
              href="/workflow"
              className="glow-btn inline-flex font-body text-sm font-medium px-6 py-3 rounded-full border border-white/15 text-white hover:bg-white/[0.08] transition-all duration-200"
            >
              Try {TOOLS[activeTab].label} →
            </Link>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08] card-hover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={TOOLS[activeTab].img}
              alt={TOOLS[activeTab].label}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${TOOLS[activeTab].gradient}`} />
            <div className="absolute bottom-5 left-5">
              <span className="font-display font-700 text-5xl opacity-30" style={{ color: TOOLS[activeTab].accent }}>
                {TOOLS[activeTab].icon}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-white/30 mb-4">Community</p>
          <h2 className="font-display font-700 text-[clamp(2rem,4vw,3.5rem)] tracking-tight text-white">
            Built by creators like you
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {GALLERY_IMAGES.map(({ src, span }, i) => (
            <div
              key={i}
              className={`relative rounded-xl overflow-hidden border border-white/[0.06] card-hover ${span} ${span ? "aspect-auto" : "aspect-square"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="w-full h-full object-cover min-h-[180px]" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-white/30 mb-4">Simple pricing</p>
        <h2 className="font-display font-700 text-[clamp(2rem,4vw,3.5rem)] tracking-tight text-white mb-6">
          Start free, scale as you grow
        </h2>
        <p className="font-body text-white/45 text-lg mb-12 max-w-xl mx-auto">
          Free forever with daily credits. Upgrade for unlimited generations, faster processing, and priority access.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              name: "Free",
              price: "$0",
              desc: "For exploring",
              features: ["50 daily credits", "Standard speed", "Community access"],
              cta: "Get started",
              highlight: false,
            },
            {
              name: "Pro",
              price: "$24",
              desc: "Per month",
              features: ["Unlimited generations", "Priority speed", "All AI models", "API access"],
              cta: "Start Pro trial",
              highlight: true,
            },
            {
              name: "Enterprise",
              price: "Custom",
              desc: "For teams",
              features: ["Custom credits", "Dedicated infra", "SSO & admin", "SLA support"],
              cta: "Contact sales",
              highlight: false,
            },
          ].map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-6 border text-left card-hover ${
                plan.highlight
                  ? "border-violet-500/40 bg-violet-950/20"
                  : "border-white/[0.07] bg-white/[0.02]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-body font-medium px-3 py-1 rounded-full">
                  Most popular
                </div>
              )}
              <p className="font-body text-white/50 text-sm mb-1">{plan.name}</p>
              <p className="font-display font-700 text-3xl text-white mb-1">{plan.price}</p>
              <p className="font-body text-white/30 text-xs mb-6">{plan.desc}</p>
              <ul className="space-y-2 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="font-body text-sm text-white/60 flex items-center gap-2">
                    <span className="text-emerald-400 text-xs">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/workflow"
                className={`block text-center font-body text-sm font-medium py-2.5 rounded-full transition-all duration-200 ${
                  plan.highlight
                    ? "bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white"
                    : "border border-white/10 text-white/70 hover:border-white/25 hover:text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-32 px-6 text-center">
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-pink-500/10 to-blue-500/10 blur-3xl rounded-full" />
          <div className="relative">
            <div className="flex justify-center mb-8 logo-glow">
              <NextFlowLogo size={52} />
            </div>
            <h2 className="font-display font-800 text-[clamp(2.5rem,6vw,5rem)] tracking-[-0.03em] leading-[1] text-white mb-6">
              Your next great
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                workflow starts here.
              </span>
            </h2>
            <p className="font-body text-white/40 text-lg mb-10">
              Join 2 million creators. No credit card needed.
            </p>
            <Link
              href="/workflow"
              className="glow-btn inline-flex font-body font-medium text-base bg-gradient-to-r from-violet-600 to-blue-600 text-white px-10 py-4 rounded-full hover:from-violet-500 hover:to-blue-500 transition-all duration-200"
            >
              Start creating for free
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.05] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <NextFlowLogo size={22} />
            <span className="font-display font-700 text-sm text-white">
              Next<span className="text-violet-400">Flow</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {["Privacy", "Terms", "Blog", "Discord", "Twitter", "Status"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-body text-sm text-white/30 hover:text-white/70 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
          <p className="font-body text-sm text-white/20">© 2025 NextFlow AI</p>
        </div>
      </footer>
    </div>
  );
}
