import React from 'react'
import {
  Activity,
  Bot,
  Calculator as CalcIcon,
  CheckCircle2,
  Clock,
  Film,
  Gauge,
  MessageCircle,
  Sparkles,
  Table2,
  UtensilsCrossed,
  Watch,
} from 'lucide-react'
import type { ProjectVisualType } from '../data/projects'

interface ProjectVisualProps {
  type: ProjectVisualType
  title: string
}

/**
 * Crisp, DPI-independent mini UI previews tailored to each project's real domain and verified metrics.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type, title }) => {
  switch (type) {
    case 'customer-analytics':
      return (
        <div
          aria-label={`${title} preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0e1726] via-[#132033] to-[#0b1320] p-5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-widest text-[#F58220] uppercase">
              Power BI · SQL · Pandas
            </span>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              3,900 rows
            </span>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="font-mono text-[9px] text-[#AAB6C8]">Revenue</p>
              <p className="font-display text-sm font-bold text-white">$233K</p>
            </div>
            <div className="rounded-xl border border-[#F58220]/30 bg-[#F58220]/10 p-2.5">
              <p className="font-mono text-[9px] text-[#ffae66]">Loyal</p>
              <p className="font-display text-sm font-bold text-white">80%</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <p className="font-mono text-[9px] text-[#AAB6C8]">Subscribed</p>
              <p className="font-display text-sm font-bold text-sky-300">27%</p>
            </div>
          </div>

          {/* Bar chart illustration */}
          <div className="flex h-16 items-end gap-2 rounded-xl border border-white/5 bg-black/20 px-3 py-2">
            {[42, 68, 55, 88, 72, 95, 62, 78].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md transition-all duration-500 group-hover:brightness-125"
                style={{
                  height: `${h}%`,
                  background:
                    i === 5
                      ? 'linear-gradient(180deg, #F58220, #b45309)'
                      : 'linear-gradient(180deg, rgba(170,182,200,0.45), rgba(56,189,248,0.18))',
                }}
              />
            ))}
          </div>
        </div>
      )

    case 'excel-dashboard':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0e1e19] via-[#132620] to-[#0f172a] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-emerald-300 uppercase">
              <Table2 className="h-3.5 w-3.5" /> Pivot Analytics
            </span>
            <span className="font-mono text-[10px] text-white/50">.XLSX</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`h-5 rounded border ${
                  i < 4
                    ? 'border-emerald-400/30 bg-emerald-400/20'
                    : i === 6 || i === 10
                      ? 'border-[#F58220]/30 bg-[#F58220]/15'
                      : 'border-white/10 bg-white/[0.04]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/20 px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full border-[5px] border-emerald-400/80 border-r-[#F58220] border-b-sky-400/70" />
              <div className="space-y-1">
                <div className="h-1.5 w-16 rounded-full bg-white/30" />
                <div className="h-1.5 w-10 rounded-full bg-emerald-400/50" />
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-300">KPI Ready</span>
          </div>
        </div>
      )

    case 'eduhub':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#101c34] via-[#172642] to-[#0e1526] p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-wide text-white">
              Rahul <span className="text-[#F58220]">EduHub</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
              <Gauge className="h-3 w-3" /> 95+ Score
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2.5 w-3/4 rounded-full bg-white/80" />
            <div className="h-2 w-1/2 rounded-full bg-white/25" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Courses', 'Guides', 'Projects'].map((label, i) => (
              <div
                key={label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center"
              >
                <div
                  className={`mx-auto mb-1.5 h-2 w-8 rounded-full ${
                    i === 1 ? 'bg-[#F58220]' : 'bg-sky-400/60'
                  }`}
                />
                <span className="font-mono text-[10px] text-white/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )

    case 'luxe-watch':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0b0d13] via-[#17161c] to-[#1e1610] p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-[11px] font-semibold tracking-[0.26em] text-amber-300 uppercase">
              LUXE TIMEPIECES
            </span>
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
              GSAP
            </span>
          </div>

          <div className="flex items-center justify-center py-1">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-amber-300/45 bg-gradient-to-b from-amber-300/15 to-transparent shadow-[0_0_40px_rgba(245,130,32,0.22)]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#0d111a]">
                <Watch className="h-8 w-8 text-amber-300 transition-transform duration-500 group-hover:rotate-12" />
              </div>
              <Clock className="absolute -right-1 -bottom-1 h-4 w-4 text-[#F58220]" />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-white/70">
            <span>Parallax · Cart</span>
            <span className="text-amber-300">Checkout Modal</span>
          </div>
        </div>
      )

    case 'zwigato':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#231411] via-[#1a1622] to-[#101827] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#F58220]">
              <UtensilsCrossed className="h-4 w-4" /> Zwigato
            </span>
            <span className="font-mono text-[10px] text-white/60">Responsive UI</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {['Signature Bowl', 'Spicy Pasta'].map((dish, idx) => (
              <div
                key={dish}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
              >
                <div
                  className="mb-2 h-10 rounded-lg"
                  style={{
                    background:
                      idx === 0
                        ? 'linear-gradient(135deg, rgba(245,130,32,0.55), rgba(239,68,68,0.28))'
                        : 'linear-gradient(135deg, rgba(251,191,36,0.45), rgba(245,130,32,0.28))',
                  }}
                />
                <p className="text-[11px] font-semibold text-white">{dish}</p>
                <p className="font-mono text-[9px] text-[#AAB6C8]">View Recipe →</p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'todo':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121a2d] via-[#172235] to-[#0f172a] p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold text-white">
              Task Flow
            </span>
            <span className="rounded-full bg-[#F58220]/15 px-2 py-0.5 font-mono text-[10px] text-[#ffae66]">
              localStorage
            </span>
          </div>

          <div className="space-y-2">
            {[
              { text: 'Ship GSAP animations', done: true },
              { text: 'Persist tasks locally', done: true },
              { text: 'Refine mobile layout', done: false },
            ].map((task) => (
              <div
                key={task.text}
                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2"
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    task.done ? 'text-[#F58220]' : 'text-white/25'
                  }`}
                />
                <span
                  className={`truncate text-xs ${
                    task.done ? 'text-white/50 line-through' : 'text-white/90'
                  }`}
                >
                  {task.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )

    case 'ai-medical':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0e1f26] via-[#122536] to-[#101827] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
              <Activity className="h-3.5 w-3.5" /> YOLO + Gemini AI
            </span>
            <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
              Streamlit
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/25 bg-black/25 p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
              <Bot className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">Multilingual Care Bot</p>
              <p className="font-mono text-[10px] text-[#AAB6C8]">
                Image detection · Voice I/O
              </p>
            </div>
          </div>
          <p className="font-mono text-[10px] text-white/55">
            Speech-to-text · Text-to-speech
          </p>
        </div>
      )

    case 'careermate':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#191530] via-[#172235] to-[#0f172a] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-violet-300">
              <Sparkles className="h-3.5 w-3.5" /> CareerMate.AI
            </span>
            <span className="font-mono text-[10px] text-white/55">Gemini AI</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Resume Review', 'Mock Interviews', 'Skill Paths', 'Voice Mode'].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-violet-400/25 bg-violet-400/10 px-2.5 py-1.5 font-mono text-[10px] text-violet-100"
                >
                  {chip}
                </span>
              )
            )}
          </div>
          <p className="font-mono text-[10px] text-[#AAB6C8]">
            Personalized guidance platform
          </p>
        </div>
      )

    case 'health-chatbot':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f2220] via-[#132234] to-[#101827] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300 uppercase">
              <MessageCircle className="h-3.5 w-3.5" /> TechSaksham AICTE
            </span>
            <span className="font-mono text-[10px] text-white/55">DistilGPT-2</span>
          </div>
          <div className="space-y-2">
            <div className="ml-auto w-3/4 rounded-2xl rounded-tr-sm bg-[#F58220]/20 px-3 py-2 text-[10px] text-white/90">
              Symptom guidance query
            </div>
            <div className="w-4/5 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] px-3 py-2 text-[10px] text-emerald-200">
              Contextual response generated via Hugging Face model.
            </div>
          </div>
        </div>
      )

    case 'connect4':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121e38] via-[#172235] to-[#0f172a] p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold text-white">Connect 4</span>
            <span className="font-mono text-[10px] text-[#AAB6C8]">2-Player JS</span>
          </div>
          <div className="mx-auto grid grid-cols-5 gap-2 rounded-2xl border border-sky-400/25 bg-sky-950/50 p-3">
            {[
              0, 0, 1, 0, 0,
              0, 2, 1, 2, 0,
              1, 2, 1, 2, 1,
            ].map((cell, i) => (
              <span
                key={i}
                className={`h-5 w-5 rounded-full ${
                  cell === 1
                    ? 'bg-[#F58220] shadow-[0_0_8px_rgba(245,130,32,0.6)]'
                    : cell === 2
                      ? 'bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.5)]'
                      : 'bg-[#101827]'
                }`}
              />
            ))}
          </div>
          <span className="text-center font-mono text-[10px] text-white/55">
            Full win detection logic
          </span>
        </div>
      )

    case 'calculator':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141c2c] via-[#1b2436] to-[#101827] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#ffae66]">
              <CalcIcon className="h-3.5 w-3.5" /> GSAP Calc
            </span>
            <span className="font-mono text-[10px] text-white/50">Keyboard Ready</span>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-right font-mono text-lg font-bold text-white">
            3,900.00
          </div>
          <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px]">
            {['7', '8', '9', '÷', '4', '5', '6', '×'].map((k, i) => (
              <div
                key={k}
                className={`rounded-lg py-1.5 text-center ${
                  i === 3 || i === 7
                    ? 'bg-[#F58220]/25 text-[#ffae66]'
                    : 'bg-white/[0.06] text-white/80'
                }`}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      )

    case 'netflix-clone':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1d0e13] via-[#151520] to-[#0d111a] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold tracking-widest text-rose-500 uppercase">
              <Film className="h-3.5 w-3.5" /> Stream UI
            </span>
            <span className="font-mono text-[10px] text-white/50">HTML · CSS</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              'from-rose-500/45 to-orange-500/20',
              'from-sky-500/35 to-indigo-500/20',
              'from-amber-500/35 to-rose-500/20',
            ].map((grad, idx) => (
              <div
                key={idx}
                className={`h-16 rounded-lg border border-white/10 bg-gradient-to-br ${grad}`}
              />
            ))}
          </div>
          <p className="font-mono text-[10px] text-white/60">
            Responsive landing &amp; grid showcase
          </p>
        </div>
      )
  }
}
