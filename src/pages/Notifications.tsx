import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Wallet,
  Award,
  Handshake,
  Bell,
  BellOff,
  ChevronRight,
  CheckCheck,
  Sparkles,
  Eye,
} from "lucide-react";
import { clsx } from "clsx";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import { notifications as mockNotifications } from "../data/mockData";
import type { Notification } from "../types";

type TabKey = "all" | "unread" | "collab" | "payment" | "grant";

type TypeConfig = {
  icon: typeof Heart;
  bg: string;
  text: string;
  route: (n: Notification) => string;
};

const TYPE_CONFIG: Record<Notification["type"], TypeConfig> = {
  match: {
    icon: Heart,
    bg: "bg-accent/10",
    text: "text-accent",
    route: () => "/match/c1",
  },
  message: {
    icon: MessageCircle,
    bg: "bg-primary/10",
    text: "text-primary",
    route: () => "/messages",
  },
  payment: {
    icon: Wallet,
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    route: () => "/wallet",
  },
  grant: {
    icon: Award,
    bg: "bg-violet-100",
    text: "text-violet-600",
    route: () => "/grants",
  },
  collab: {
    icon: Handshake,
    bg: "bg-amber-100",
    text: "text-amber-600",
    route: () => "/opportunities",
  },
  system: {
    icon: Bell,
    bg: "bg-slate-100",
    text: "text-slate-600",
    route: () => "/profile",
  },
};

function groupByDay(list: Notification[]) {
  const today: Notification[] = [];
  const yesterday: Notification[] = [];
  const earlier: Notification[] = [];
  list.forEach((n) => {
    const t = n.time.toLowerCase();
    if (t.includes("min") || t.includes("il y a") && !t.includes("jour")) {
      if (t.includes("2 jours") || t.includes("3 jours") || t.includes("semaine")) {
        earlier.push(n);
      } else if (t.includes("jour")) {
        earlier.push(n);
      } else {
        today.push(n);
      }
    } else if (t.startsWith("hier")) {
      yesterday.push(n);
    } else {
      earlier.push(n);
    }
  });
  return { today, yesterday, earlier };
}

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<Notification[]>(mockNotifications);
  const [tab, setTab] = useState<TabKey>("all");
  const [emptyDemo, setEmptyDemo] = useState(false);

  const filtered = useMemo(() => {
    if (emptyDemo) return [];
    switch (tab) {
      case "unread":
        return items.filter((n) => !n.read);
      case "collab":
        return items.filter((n) => n.type === "collab" || n.type === "match");
      case "payment":
        return items.filter((n) => n.type === "payment");
      case "grant":
        return items.filter((n) => n.type === "grant");
      default:
        return items;
    }
  }, [items, tab, emptyDemo]);

  const { today, yesterday, earlier } = useMemo(() => groupByDay(filtered), [filtered]);
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClick = (n: Notification) => {
    setItems((prev) => prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
    const cfg = TYPE_CONFIG[n.type];
    navigate(cfg.route(n));
  };

  const tabs: { key: TabKey; label: string; count?: number }[] = [
    { key: "all", label: "Toutes", count: items.length },
    { key: "unread", label: "Non lues", count: unreadCount },
    { key: "collab", label: "Collabs" },
    { key: "payment", label: "Paiements" },
    { key: "grant", label: "Grants" },
  ];

  return (
    <AppShell>
      <TopBar
        title="Notifications"
        back={false}
        right={
          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="text-xs font-semibold text-primary inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-primary/5 active:scale-95 transition disabled:opacity-40 disabled:pointer-events-none"
            aria-label="Tout marquer lu"
          >
            <CheckCheck className="w-4 h-4" />
            Tout marquer lu
          </button>
        }
      />

      <div className="pt-2 pb-8 safe-bottom">
        {/* Tabs */}
        <section className="px-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none -mx-1 px-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={clsx(
                  "flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition inline-flex items-center gap-1.5",
                  tab === t.key
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200"
                )}
              >
                {t.label}
                {typeof t.count === "number" && t.count > 0 && (
                  <span
                    className={clsx(
                      "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold",
                      tab === t.key ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                    )}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Empty state */}
        {filtered.length === 0 ? (
          <EmptyState onToggle={() => setEmptyDemo(false)} />
        ) : (
          <>
            {today.length > 0 && (
              <NotifGroup label="Aujourd'hui" items={today} onClick={handleClick} />
            )}
            {yesterday.length > 0 && (
              <NotifGroup label="Hier" items={yesterday} onClick={handleClick} />
            )}
            {earlier.length > 0 && (
              <NotifGroup label="Plus tôt" items={earlier} onClick={handleClick} />
            )}
          </>
        )}

        {/* Toggle démo empty state */}
        <div className="px-4 mt-6">
          <button
            onClick={() => setEmptyDemo((v) => !v)}
            className="w-full inline-flex items-center justify-center gap-2 text-[11px] text-slate-400 hover:text-slate-600 py-2 rounded-full border border-dashed border-slate-200 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {emptyDemo ? "Afficher les notifications" : "Démo : état vide"}
          </button>
        </div>

        {/* Paramètres de notifications */}
        <section className="px-4 mt-6">
          <Link
            to="/settings"
            className="card flex items-center gap-3 !p-4 group active:scale-[0.99] transition"
          >
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <BellOff className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-sm text-slate-900">
                Paramètres de notifications
              </p>
              <p className="text-xs text-slate-500 mt-0.5">Gère tes préférences →</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 transition" />
          </Link>
        </section>
      </div>
    </AppShell>
  );
}

function NotifGroup({
  label,
  items,
  onClick,
}: {
  label: string;
  items: Notification[];
  onClick: (n: Notification) => void;
}) {
  return (
    <section className="mt-6">
      <div className="px-4 flex items-center justify-between">
        <h2 className="font-display font-bold text-sm text-slate-900">{label}</h2>
        <span className="text-[11px] text-slate-400">{items.length} notifs</span>
      </div>
      <ul className="mt-2 px-4 space-y-2">
        <AnimatePresence initial={false}>
          {items.map((n, i) => (
            <NotifItem key={n.id} notif={n} index={i} onClick={onClick} />
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

function NotifItem({
  notif,
  index,
  onClick,
}: {
  notif: Notification;
  index: number;
  onClick: (n: Notification) => void;
}) {
  const cfg = TYPE_CONFIG[notif.type];
  const Icon = cfg.icon;
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ delay: index * 0.04, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "relative group rounded-3xl p-3 flex items-start gap-3 shadow-card border transition active:scale-[0.99] cursor-pointer",
        notif.read
          ? "bg-white border-slate-100"
          : "bg-primary-50/60 border-primary/10"
      )}
      onClick={() => onClick(notif)}
    >
      {!notif.read && (
        <span
          aria-label="Non lu"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_0_3px_rgba(79,70,229,0.15)]"
        />
      )}

      <div
        className={clsx(
          "w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ml-2",
          cfg.bg,
          cfg.text
        )}
      >
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-sm text-slate-900 truncate">{notif.title}</p>
          <span className="text-[10px] text-slate-400 flex-shrink-0 mt-0.5">{notif.time}</span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{notif.body}</p>
        <div className="mt-2 flex items-center gap-2">
          <span
            className={clsx(
              "inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full transition",
              cfg.bg,
              cfg.text,
              "md:opacity-0 md:group-hover:opacity-100"
            )}
          >
            <Eye className="w-3 h-3" />
            Voir
          </span>
        </div>
      </div>
    </motion.li>
  );
}

function EmptyState({ onToggle }: { onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mx-4 mt-10 rounded-3xl p-8 bg-gradient-to-br from-surface-lavender to-white border border-primary/10 text-center shadow-card"
    >
      <div className="mx-auto w-20 h-20 rounded-3xl bg-white shadow-pop flex items-center justify-center relative">
        <Bell className="w-9 h-9 text-primary" />
        <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent/90 text-white text-xs flex items-center justify-center">
          🌙
        </span>
      </div>
      <h3 className="mt-5 font-display font-bold text-lg text-slate-900">
        Tout est calme pour l'instant 🌙
      </h3>
      <p className="mt-2 text-sm text-slate-500">
        Aucune nouvelle notif. Profite du moment ou va explorer des collabs.
      </p>
      <button
        onClick={onToggle}
        className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary px-4 py-2 rounded-full bg-white border border-primary/20 hover:bg-primary/5 active:scale-95 transition"
      >
        <Sparkles className="w-3.5 h-3.5" />
        Rafraîchir
      </button>
    </motion.div>
  );
}
