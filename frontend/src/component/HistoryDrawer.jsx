import { useCallback, useEffect, useState } from "react";
import {
  FaCommentDots,
  FaPlus,
  FaRobot,
  FaSearch,
  FaTimes,
  FaTrash,
} from "react-icons/fa";
import axios from "axios";

function HistoryDrawer({
  apiBase,
  open,
  activeConversationId,
  refreshTrigger,
  onClose,
  onNewChat,
  onSelectChat,
  onDeletedActiveChat,
}) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${apiBase}/history`);
      setHistory(Array.isArray(res.data) ? res.data : []);
    } catch {
      setError("Could not load history. Check backend & MongoDB.");
    } finally {
      setLoading(false);
    }
  }, [apiBase]);

  useEffect(() => {
    let active = true;
    axios
      .get(`${apiBase}/history`)
      .then((res) => {
        if (!active) return;
        setHistory(Array.isArray(res.data) ? res.data : []);
        setError("");
      })
      .catch(() => {
        if (!active) return;
        setError("Could not load history. Check backend & MongoDB.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [apiBase, refreshTrigger]);

  const deleteChat = async (e, id) => {
    e.stopPropagation();
    try {
      await axios.delete(`${apiBase}/history/${id}`);
      setHistory((prev) => prev.filter((chat) => chat._id !== id));
      if (id === activeConversationId) {
        onDeletedActiveChat();
      }
    } catch {
      setError("Failed to delete conversation.");
    }
  };

  const filteredHistory = history.filter((chat) =>
    (chat.title || "Untitled Chat").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar / Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 shrink-0 flex-col border-r border-white/[0.08] bg-[#111118] transition-all duration-300 ease-out lg:static lg:z-auto ${
          open
            ? "translate-x-0 lg:ml-0"
            : "-translate-x-full lg:-ml-72 lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-14 items-center justify-between border-b border-white/[0.08] px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600">
              <FaRobot size={14} className="text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-white">
              Skill<span className="text-violet-400">Nova</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          >
            <FaTimes size={13} />
          </button>
        </div>

        {/* New Chat + Search */}
        <div className="space-y-3 p-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:bg-violet-500 cursor-pointer"
          >
            <FaPlus size={11} />
            New Chat
          </button>

          <div className="relative">
            <FaSearch
              size={12}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats..."
              className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2 pl-8 pr-3 text-xs text-slate-200 placeholder-slate-500 outline-none transition focus:border-violet-500/50"
            />
          </div>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto px-3 pb-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Recent Chats
            </span>
            {error && (
              <button
                type="button"
                onClick={fetchHistory}
                className="text-[10px] font-medium text-violet-400 hover:underline cursor-pointer"
              >
                Retry
              </button>
            )}
          </div>

          {error && (
            <div className="mb-2 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-300">
              {error}
            </div>
          )}

          {loading ? (
            <div className="space-y-2 pt-1">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-9 animate-pulse rounded-lg bg-white/[0.05]"
                />
              ))}
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="mt-10 text-center">
              <FaCommentDots
                size={22}
                className="mx-auto mb-2 text-slate-600"
              />
              <p className="text-xs text-slate-500">
                {search ? "No matching chats" : "No conversations yet"}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredHistory.map((chat) => {
                const isActive = chat._id === activeConversationId;
                return (
                  <div
                    key={chat._id}
                    onClick={() => onSelectChat(chat._id, chat.title)}
                    className={`group flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs transition ${
                      isActive
                        ? "border-violet-500/35 bg-violet-500/15 text-white"
                        : "border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <FaCommentDots
                        size={12}
                        className={`shrink-0 ${
                          isActive ? "text-violet-400" : "text-slate-500"
                        }`}
                      />
                      <span className="truncate font-medium">
                        {chat.title || "Untitled Chat"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => deleteChat(e, chat._id)}
                      aria-label="Delete chat"
                      className="shrink-0 rounded-md p-1 text-slate-500 opacity-100 transition hover:bg-rose-500/15 hover:text-rose-400 lg:opacity-0 lg:group-hover:opacity-100 cursor-pointer"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Info */}
        <div className="border-t border-white/[0.08] px-4 py-3 text-[11px] text-slate-500">
          <div className="flex items-center justify-between">
            <span>SkillNova AI</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Ready
            </span>
          </div>
          <p className="mt-0.5 text-[10px] text-slate-600">
            Built by Priya Singh
          </p>
        </div>
      </aside>
    </>
  );
}

export default HistoryDrawer;
