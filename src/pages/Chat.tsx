import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Phone,
  Video,
  MoreHorizontal,
  Plus,
  Smile,
  Send,
  FileCheck,
  Folder,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import Avatar from "../components/ui/Avatar";
import { conversations } from "../data/mockData";
import type { Message } from "../types";

const QUICK_REPLIES = [
  "Dispo demain 18h",
  "On s'appelle ?",
  "Je t'envoie le brief",
];

type LocalMessage = Message & { day?: string };

export default function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const conv = useMemo(() => conversations.find((c) => c.id === id), [id]);

  const seed: LocalMessage[] = useMemo(() => {
    if (!conv) return [];
    const base: LocalMessage[] = conv.messages.map((m) => ({ ...m, day: "Hier" }));
    if (conv.id === "conv1") {
      base.push({
        id: "m-contract",
        senderId: conv.creator.id,
        text: "Contrat prêt à signer",
        time: "12:40",
        type: "contract",
        day: "Aujourd'hui",
      });
    }
    return base;
  }, [conv]);

  const [messages, setMessages] = useState<LocalMessage[]>(seed);
  const [draft, setDraft] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(seed);
  }, [seed]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "auto", block: "end" });
  }, [messages.length]);

  if (!conv) {
    return (
      <AppShell hideTabBar>
        <div className="p-8 text-center">
          <h1 className="font-display font-bold text-xl text-slate-900 mb-2">
            Conversation introuvable
          </h1>
          <button onClick={() => navigate("/messages")} className="text-primary font-semibold">
            Retour aux messages
          </button>
        </div>
      </AppShell>
    );
  }

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const msg: LocalMessage = {
      id: `m-${Date.now()}`,
      senderId: "me",
      text: clean,
      time: "Maintenant",
      me: true,
      day: "Aujourd'hui",
    };
    setMessages((prev) => [...prev, msg]);
    setDraft("");
  };

  const grouped = groupByDay(messages);

  return (
    <AppShell hideTabBar>
      <div className="min-h-screen flex flex-col bg-surface-cream">
        {/* Top bar custom */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-slate-100">
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95 transition"
                aria-label="Retour"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <Link
                to={`/creator/${conv.creator.id}`}
                className="flex items-center gap-2.5 min-w-0 hover:opacity-80 transition"
              >
                <div className="relative shrink-0">
                  <Avatar src={conv.creator.avatar} alt={conv.creator.name} size={38} />
                  {conv.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-slate-900 truncate leading-tight">
                    {conv.creator.name}
                  </p>
                  <p
                    className={`text-[11px] leading-tight ${
                      conv.online ? "text-green-600" : "text-slate-400"
                    }`}
                  >
                    {conv.online ? "en ligne" : "vu il y a 10 min"}
                  </p>
                </div>
              </Link>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <IconBtn label="Appeler">
                <Phone className="w-5 h-5" />
              </IconBtn>
              <IconBtn label="Appel vidéo">
                <Video className="w-5 h-5" />
              </IconBtn>
              <IconBtn label="Plus d'options">
                <MoreHorizontal className="w-5 h-5" />
              </IconBtn>
            </div>
          </div>
          {conv.id === "conv1" && (
            <Link
              to="/project/p1"
              className="flex items-center gap-2 mx-3 mb-2 px-3 py-2 rounded-2xl bg-primary/10 hover:bg-primary/15 transition"
            >
              <Folder className="w-4 h-4 text-primary" aria-hidden />
              <span className="text-xs text-slate-700">
                <span className="font-semibold text-primary">Projet</span> · Ramadan Mood 2026
              </span>
              <span className="ml-auto text-[11px] text-primary font-semibold">Ouvrir →</span>
            </Link>
          )}
        </header>

        {/* Messages */}
        <div ref={scrollerRef} className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          <AnimatePresence initial={false}>
            {grouped.map((group) => (
              <div key={group.day} className="space-y-2">
                <div className="flex items-center justify-center py-1">
                  <span className="text-[11px] font-semibold text-slate-400 bg-white/70 px-3 py-0.5 rounded-full border border-slate-100">
                    {group.day}
                  </span>
                </div>
                {group.items.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.03, 0.2), duration: 0.25 }}
                    className={`flex ${m.me ? "justify-end" : "justify-start"}`}
                  >
                    <MessageBubble msg={m} />
                  </motion.div>
                ))}
              </div>
            ))}
          </AnimatePresence>
          <div ref={endRef} />
        </div>

        {/* Quick replies */}
        <div className="px-3 pb-2 pt-1 bg-gradient-to-b from-transparent to-white/60">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {QUICK_REPLIES.map((r) => (
              <button
                key={r}
                onClick={() => send(r)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:bg-primary hover:text-white hover:border-primary active:scale-95 transition"
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
          className="sticky bottom-0 glass border-t border-white/60 px-3 py-2.5 flex items-center gap-2"
        >
          <button
            type="button"
            aria-label="Joindre un fichier"
            className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 active:scale-95 transition"
          >
            <Plus className="w-5 h-5" />
          </button>
          <div className="flex-1 flex items-center gap-1 bg-slate-100 rounded-full pl-4 pr-1 py-1">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Message..."
              className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400 py-2"
              aria-label="Écrire un message"
            />
            <button
              type="button"
              aria-label="Emojis"
              className="w-8 h-8 rounded-full text-slate-500 hover:text-primary flex items-center justify-center"
            >
              <Smile className="w-5 h-5" />
            </button>
          </div>
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Envoyer"
            className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 disabled:opacity-40 disabled:bg-slate-300 active:scale-95 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </AppShell>
  );
}

function IconBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      aria-label={label}
      className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 active:scale-95 transition"
    >
      {children}
    </button>
  );
}

function MessageBubble({ msg }: { msg: LocalMessage }) {
  if (msg.type === "contract") {
    return (
      <div className="max-w-[80%]">
        <div className="bg-white rounded-3xl rounded-bl-md border border-primary/20 shadow-card p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-primary" aria-hidden />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-slate-900">
                Contrat de collaboration
              </p>
              <p className="text-[11px] text-slate-500">Ramadan Mood 2026 · 450 TND</p>
            </div>
          </div>
          <Link
            to="/contract/c1"
            className="block w-full text-center text-sm font-semibold text-primary bg-primary/10 hover:bg-primary/15 rounded-xl py-2 transition"
          >
            Voir le contrat →
          </Link>
        </div>
        <p className="text-[10px] text-slate-400 mt-1 ml-2">{msg.time}</p>
      </div>
    );
  }

  const isMe = !!msg.me;
  return (
    <div className={`max-w-[78%] ${isMe ? "items-end" : "items-start"} flex flex-col`}>
      <div
        className={`px-4 py-2.5 text-sm leading-snug ${
          isMe
            ? "bg-primary text-white rounded-3xl rounded-br-md"
            : "bg-white text-slate-900 rounded-3xl rounded-bl-md shadow-sm"
        }`}
      >
        {msg.text}
      </div>
      <p className={`text-[10px] text-slate-400 mt-1 ${isMe ? "mr-2" : "ml-2"}`}>{msg.time}</p>
    </div>
  );
}

function groupByDay(messages: LocalMessage[]) {
  const map = new Map<string, LocalMessage[]>();
  for (const m of messages) {
    const day = m.day || "Aujourd'hui";
    if (!map.has(day)) map.set(day, []);
    map.get(day)!.push(m);
  }
  return Array.from(map.entries()).map(([day, items]) => ({ day, items }));
}
