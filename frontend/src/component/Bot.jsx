import { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  FaArrowUp,
  FaCheck,
  FaCode,
  FaCopy,
  FaExclamationTriangle,
  FaLightbulb,
  FaRobot,
  FaTimes,
  FaUserTie,
} from "react-icons/fa";
import Navbar from "./Navbar";
import HistoryDrawer from "./HistoryDrawer";
import MarkdownRenderer from "./MarkdownRenderer";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:4002/bot/v1";

const STARTER_PROMPTS = [
  {
    icon: FaCode,
    label: "Explain React Hooks",
    prompt: "Explain useState, useEffect, and useRef in React with simple code examples.",
  },
  {
    icon: FaUserTie,
    label: "MERN Interview Q&A",
    prompt: "Give me 5 important MERN stack interview questions with concise answers.",
  },
  {
    icon: FaLightbulb,
    label: "REST API Best Practices",
    prompt: "What are the best practices for designing clean REST APIs in Node.js and Express?",
  },
  {
    icon: FaRobot,
    label: "DSA Binary Search",
    prompt: "Explain Binary Search step-by-step and write clean JavaScript code with time complexity.",
  },
];

function Bot({ onHome }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(
    () => (typeof window !== "undefined" ? window.innerWidth >= 1024 : true)
  );
  const [conversationId, setConversationId] = useState(null);
  const [chatTitle, setChatTitle] = useState("New Chat");
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Auto-resize textarea height based on content
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  const sendText = async (rawText) => {
    const text = rawText.trim();
    if (!text || loading) return;

    setError("");
    setInput("");
    setLoading(true);

    // Show user message immediately for a snappy feel
    setMessages((prev) => [...prev, { sender: "user", text }]);

    try {
      const res = await axios.post(`${API_BASE}/message`, {
        text,
        conversationId,
      });

      if (res.data?.conversationId) {
        setConversationId(res.data.conversationId);
      }
      if (res.data?.title) {
        setChatTitle(res.data.title);
      }
      if (res.data?.botMessage) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: res.data.botMessage },
        ]);
      }

      // Refresh sidebar list so new/updated chat appears at the top
      setRefreshTrigger((prev) => prev + 1);
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        "Could not reach SkillNova backend. Make sure Express server and MongoDB are running.";
      setError(msg);
      // Remove optimistic user message or let user retry
      setInput(text);
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendText(input);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInput("");
    setError("");
    setConversationId(null);
    setChatTitle("New Chat");
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
    textareaRef.current?.focus();
  };

  const handleSelectChat = async (id, title) => {
    setError("");
    setLoadingChat(true);
    setConversationId(id);
    setChatTitle(title || "Untitled Chat");
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }

    try {
      const res = await axios.get(`${API_BASE}/history/${id}`);
      setMessages(res.data?.messages || []);
      if (res.data?.conversation?.title) {
        setChatTitle(res.data.conversation.title);
      }
    } catch (err) {
      setError(
        err.response?.data?.error || "Could not load this conversation."
      );
      setMessages([]);
    } finally {
      setLoadingChat(false);
    }
  };

  const handleCopyReply = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0f] text-slate-100">
      {/* Persistent Desktop Sidebar / Mobile Drawer */}
      <HistoryDrawer
        apiBase={API_BASE}
        open={sidebarOpen}
        activeConversationId={conversationId}
        refreshTrigger={refreshTrigger}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeletedActiveChat={handleNewChat}
      />

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          title={chatTitle}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onNewChat={handleNewChat}
          onHome={onHome}
        />

        {/* Scrollable Chat Stream */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          <div className="mx-auto w-full max-w-3xl">
            {loadingChat ? (
              <div className="space-y-5 pt-8">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-16 animate-pulse rounded-2xl bg-white/[0.04] ${
                      i % 2 === 1 ? "ml-auto w-2/3" : "w-5/6"
                    }`}
                  />
                ))}
              </div>
            ) : messages.length === 0 ? (
              /* Empty Welcome State with Starter Prompts */
              <div className="flex min-h-[62vh] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-[0_0_50px_rgba(124,58,237,0.4)]">
                  <FaRobot size={28} className="text-white" />
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  What are we learning today?
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-6 text-slate-400">
                  Ask coding doubts, debug errors, practice interview questions,
                  or explore new technologies with clean Markdown explanations.
                </p>

                <div className="mt-8 grid w-full max-w-2xl gap-3 text-left sm:grid-cols-2">
                  {STARTER_PROMPTS.map(({ icon: Icon, label, prompt }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => sendText(prompt)}
                      className="group rounded-2xl border border-white/[0.08] bg-[#111118] p-4 transition hover:border-violet-500/40 hover:bg-[#161622] cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                        <Icon size={12} />
                        {label}
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-400 group-hover:text-slate-300">
                        {prompt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Messages List */
              <div className="space-y-6 pb-4">
                {messages.map((msg, idx) =>
                  msg.sender === "user" ? (
                    <div key={msg._id || idx} className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-violet-600 px-4 py-3 text-sm leading-6 text-white shadow-md shadow-violet-950/30 whitespace-pre-wrap break-words">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div
                      key={msg._id || idx}
                      className="group flex items-start gap-3.5"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-md shadow-violet-950/40">
                        <FaRobot size={14} className="text-white" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-200">
                            SkillNova
                          </span>
                          <span className="text-[10px] text-slate-600">AI</span>
                        </div>

                        <div className="rounded-2xl rounded-tl-sm border border-white/[0.07] bg-[#111118] px-5 py-4 text-sm text-slate-200">
                          <MarkdownRenderer content={msg.text} />
                        </div>

                        <div className="mt-1.5 flex items-center gap-2 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => handleCopyReply(msg.text, idx)}
                            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-200 cursor-pointer"
                          >
                            {copiedIdx === idx ? (
                              <>
                                <FaCheck size={10} className="text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <FaCopy size={10} />
                                Copy response
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )}

                {loading && (
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600">
                      <FaRobot size={14} className="text-white" />
                    </div>
                    <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-white/[0.07] bg-[#111118] px-5 py-4">
                      <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-violet-400" />
                      <span className="ml-2 text-xs text-slate-500">
                        Thinking...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </main>

        {/* Composer Dock */}
        <footer className="shrink-0 border-t border-white/[0.06] bg-[#0a0a0f]/90 px-4 pb-4 pt-3 backdrop-blur-md sm:px-6">
          <div className="mx-auto w-full max-w-3xl">
            {error && (
              <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                <div className="flex items-center gap-2">
                  <FaExclamationTriangle className="shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setError("")}
                  aria-label="Dismiss error"
                  className="text-rose-300 hover:text-white cursor-pointer"
                >
                  <FaTimes size={12} />
                </button>
              </div>
            )}

            <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-[#14141d] px-4 py-2.5 shadow-lg transition focus-within:border-violet-500/50 focus-within:ring-1 focus-within:ring-violet-500/25">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask SkillNova anything..."
                className="max-h-40 flex-1 resize-none bg-transparent py-1.5 text-sm leading-6 text-slate-100 placeholder-slate-500 outline-none"
              />

              <button
                type="button"
                onClick={() => sendText(input)}
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="mb-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-slate-500 cursor-pointer"
              >
                <FaArrowUp size={14} />
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-slate-600">
              Press <span className="text-slate-400">Enter</span> to send •{" "}
              <span className="text-slate-400">Shift + Enter</span> for a new
              line
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Bot;
