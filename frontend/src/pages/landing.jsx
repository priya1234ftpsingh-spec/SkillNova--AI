import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBolt,
  FaCode,
  FaHistory,
  FaRobot,
} from "react-icons/fa";

const FEATURES = [
  {
    icon: FaBolt,
    title: "Ultra-Fast Groq AI",
    desc: "Low-latency LLM responses engineered for smooth, real-time problem solving.",
    accent: "from-violet-500/20 to-indigo-500/10 text-violet-300",
  },
  {
    icon: FaCode,
    title: "Structured Markdown & Code",
    desc: "Headings, tables, clean formatting, and one-click copyable code blocks.",
    accent: "from-fuchsia-500/20 to-purple-500/10 text-fuchsia-300",
  },
  {
    icon: FaHistory,
    title: "Saved Chat History",
    desc: "Conversations persist in MongoDB Atlas so you can revisit or manage anytime.",
    accent: "from-cyan-500/20 to-blue-500/10 text-cyan-300",
  },
];

function Landing({ onStart }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0a0f] text-slate-100">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute bottom-[-180px] right-[-120px] h-[420px] w-[420px] rounded-full bg-fuchsia-600/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-lg shadow-violet-900/40">
            <FaRobot size={17} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Skill<span className="text-violet-400">Nova</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white cursor-pointer"
        >
          Open Chat
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-10 md:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Column: Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Powered by Groq AI • Full-Stack MERN
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Learn Smarter.{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
                Build Faster.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
              Your personal AI companion for coding, interview preparation,
              debugging, and learning new technologies — with clean Markdown
              answers and persistent conversation history.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onStart}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(124,58,237,0.35)] transition hover:from-violet-500 hover:to-purple-500 cursor-pointer sm:text-base"
              >
                Start Chatting
                <FaArrowRight size={13} />
              </motion.button>

              <span className="text-xs text-slate-500 sm:text-sm">
                No login required • Instant answers
              </span>
            </div>

            <p className="mt-8 text-xs text-slate-500">
              Designed &amp; developed by{" "}
              <span className="font-medium text-slate-300">Priya Singh</span>
            </p>
          </motion.div>

          {/* Right Column: Live-feel Chat Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-violet-600/20 via-transparent to-fuchsia-600/20 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111118]/90 shadow-2xl backdrop-blur-xl">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  SkillNova Workspace
                </span>
                <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                  Live AI
                </span>
              </div>

              {/* Preview Conversation */}
              <div className="space-y-4 p-5 text-sm">
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-violet-600 px-4 py-2.5 text-white shadow-sm">
                    Explain React useEffect in simple words with an example.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600">
                    <FaRobot size={12} className="text-white" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2.5 text-slate-300">
                    <p className="leading-6">
                      <strong className="text-white">useEffect</strong> lets you
                      run side effects in React — like API calls, timers, or
                      scrolling — after rendering.
                    </p>
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0b12]">
                      <div className="border-b border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        jsx
                      </div>
                      <pre className="overflow-x-auto p-3 font-mono text-[12px] leading-5 text-slate-300">
                        <code>{`useEffect(() => {
  fetchHistory();
}, [open]);`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-16 grid gap-4 sm:grid-cols-3"
        >
          {FEATURES.map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/[0.08] bg-[#111118]/70 p-5 transition hover:border-white/15 hover:bg-[#14141f]"
            >
              <div
                className={`mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent}`}
              >
                <Icon size={17} />
              </div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-slate-400">{desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/[0.07] pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} SkillNova • Built with React, Node.js,
          MongoDB &amp; Groq AI • Priya Singh
        </footer>
      </main>
    </div>
  );
}

export default Landing;
