import { FaBars, FaHome, FaPlus } from "react-icons/fa";

function Navbar({ title, onToggleSidebar, onNewChat, onHome }) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#0d0d14]/85 px-4 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle chat history"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <FaBars size={14} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold text-slate-100">
            {title || "New Chat"}
          </h1>
        </div>

        <span className="hidden rounded-full border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-medium text-violet-300 sm:inline-flex">
          Groq AI
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onNewChat}
          title="Start a new chat"
          className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white cursor-pointer"
        >
          <FaPlus size={11} />
          <span className="hidden sm:inline">New Chat</span>
        </button>

        <button
          type="button"
          onClick={onHome}
          title="Back to Home"
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <FaHome size={13} />
          <span className="hidden sm:inline">Home</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
