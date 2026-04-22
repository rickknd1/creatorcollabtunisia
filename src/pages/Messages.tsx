import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Edit3, Search, MessageCircle, Sparkles } from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import { conversations, creators } from "../data/mockData";

type Filter = "all" | "unread";

export default function MessagesPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const activeNow = useMemo(
    () => creators.filter((c) => ["c2", "c6", "c4", "c1", "c8"].includes(c.id)).slice(0, 6),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations.filter((c) => {
      if (filter === "unread" && c.unread === 0) return false;
      if (!q) return true;
      return (
        c.creator.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const recent = filtered.filter((_, i) => i < 2);
  const collabs = filtered.filter((_, i) => i >= 2);

  return (
    <AppShell>
      <TopBar
        title="Messages"
        back={false}
        right={
          <button
            aria-label="Nouveau message"
            className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center active:scale-95 transition"
          >
            <Edit3 className="w-5 h-5" />
          </button>
        }
      />

      <div className="px-4 pt-3 pb-2 space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-slate-100 rounded-2xl px-3 py-2.5">
            <Search className="w-4 h-4 text-slate-400" aria-hidden />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher dans les messages..."
              className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400"
              aria-label="Chercher dans les messages"
            />
          </div>
          <div className="flex gap-1 bg-slate-100 rounded-2xl p-1">
            {(["all", "unread"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition ${
                  filter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
              >
                {f === "all" ? "Tous" : "Non lus"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="px-4 pt-1 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-accent" aria-hidden />
          <h2 className="font-display font-bold text-sm text-slate-900">Actifs maintenant</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 no-scrollbar">
          {activeNow.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex flex-col items-center gap-1.5 shrink-0 w-16"
            >
              <div className="relative">
                <Avatar src={c.avatar} alt={c.name} size={56} ring />
                <span
                  className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white"
                  aria-label="En ligne"
                />
              </div>
              <span className="text-[11px] text-slate-600 truncate w-full text-center">
                {c.name.split(" ")[0]}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="h-px bg-slate-100 mx-4" />

      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="px-2 pt-3 pb-24 safe-bottom">
          {recent.length > 0 && (
            <ConversationGroup title="Récents" items={recent} startDelay={0} />
          )}
          {collabs.length > 0 && (
            <ConversationGroup
              title="Collabs en cours"
              items={collabs}
              startDelay={recent.length * 0.05}
            />
          )}
        </div>
      )}
    </AppShell>
  );
}

function ConversationGroup({
  title,
  items,
  startDelay,
}: {
  title: string;
  items: typeof conversations;
  startDelay: number;
}) {
  return (
    <section className="mb-4">
      <h3 className="px-3 pt-3 pb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        {title}
      </h3>
      <ul className="space-y-0.5">
        {items.map((c, i) => (
          <motion.li
            key={c.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: startDelay + i * 0.05, duration: 0.35 }}
          >
            <Link
              to={`/chat/${c.id}`}
              className="flex items-center gap-3 px-3 py-2.5 rounded-2xl hover:bg-surface-cream transition group"
            >
              <div className="relative shrink-0">
                <Avatar src={c.creator.avatar} alt={c.creator.name} size={52} ring={c.online} />
                {c.online && (
                  <span
                    className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-white"
                    aria-label="En ligne"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-slate-900 truncate">
                    {c.creator.name}
                  </span>
                  <span
                    className={`text-[11px] shrink-0 ${
                      c.unread > 0 ? "text-primary font-semibold" : "text-slate-400"
                    }`}
                  >
                    {c.time}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-0.5">
                  <span
                    className={`text-sm truncate ${
                      c.unread > 0 ? "text-slate-900 font-semibold" : "text-slate-500"
                    }`}
                  >
                    {c.lastMessage}
                  </span>
                  {c.unread > 0 && (
                    <span className="shrink-0 min-w-5 h-5 px-1.5 rounded-full bg-accent text-white text-[11px] font-bold flex items-center justify-center">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function EmptyState() {
  return (
    <div className="px-8 py-16 flex flex-col items-center text-center safe-bottom">
      <div className="w-24 h-24 rounded-full bg-surface-lavender flex items-center justify-center mb-4">
        <MessageCircle className="w-12 h-12 text-primary" aria-hidden />
      </div>
      <h3 className="font-display font-bold text-lg text-slate-900 mb-1">Pas encore de messages</h3>
      <p className="text-sm text-slate-500 max-w-xs">
        Envoie ton premier message à un créateur pour démarrer une collab !
      </p>
    </div>
  );
}
