import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SlidersHorizontal,
  X,
  Star,
  Send,
  LayoutGrid,
  Layers,
  MapPin,
  Users,
  ShieldCheck,
  Sparkles,
  Briefcase,
  Wallet,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { creators } from "../data/mockData";
import type { Creator } from "../types";

type FilterKey =
  | "all"
  | "micro"
  | "etabli"
  | "pro"
  | "video"
  | "photo"
  | "music"
  | "ramadan";

type ViewMode = "stack" | "grid";

type OppType = "sponsoring" | "collab" | "grant";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "micro", label: "Micro" },
  { key: "etabli", label: "Établi" },
  { key: "pro", label: "Pro" },
  { key: "video", label: "Vidéo" },
  { key: "photo", label: "Photo" },
  { key: "music", label: "Music" },
  { key: "ramadan", label: "Ramadan-ready" },
];

function matchesFilter(c: Creator, f: FilterKey): boolean {
  switch (f) {
    case "all":
      return true;
    case "micro":
      return c.level === "Micro";
    case "etabli":
      return c.level === "Établi";
    case "pro":
      return c.level === "Pro";
    case "video":
      return c.category === "Vidéo" || c.category === "Motion";
    case "photo":
      return c.category === "Photo";
    case "music":
      return c.category === "Musique";
    case "ramadan":
      return c.niches.some((n) => /ramadan|mode|lifestyle|cuisine/i.test(n));
    default:
      return true;
  }
}

function formatFollowers(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k";
  return String(n);
}

export default function TalentSpotlightPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [view, setView] = useState<ViewMode>("stack");
  const [index, setIndex] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [modalCreator, setModalCreator] = useState<Creator | null>(null);

  const filtered = useMemo(() => {
    const list = creators.filter((c) => matchesFilter(c, filter));
    return list.length > 0 ? list : creators;
  }, [filter]);

  const current = filtered[index % filtered.length];
  const next = filtered[(index + 1) % filtered.length];

  const goNext = () => setIndex((i) => i + 1);
  const saveCurrent = () => {
    if (!current) return;
    setSavedIds((ids) => (ids.includes(current.id) ? ids : [...ids, current.id]));
    goNext();
  };
  const openModal = (c: Creator) => setModalCreator(c);

  const handleReset = () => {
    setIndex(0);
  };

  return (
    <AppShell>
      <TopBar
        title="Talent Spotlight"
        back
        right={
          <button
            onClick={handleReset}
            aria-label="Filtres"
            className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        }
      />

      <div className="pb-28 safe-bottom">
        {/* Banner coral */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-4 rounded-3xl bg-coral-gradient p-5 text-white shadow-pop relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-dotted opacity-15" aria-hidden />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wide mb-3">
              <Sparkles className="w-3 h-3" /> Discovery mode
            </div>
            <h2 className="font-display font-extrabold text-[22px] leading-tight">
              Découvre les créateurs tunisiens authentiques
            </h2>
            <p className="mt-2 text-white/90 text-xs leading-relaxed">
              Envoie une Opportunity Card · le créateur accepte ou refuse librement.
            </p>
          </div>
        </motion.div>

        {/* Filters chips + view toggle */}
        <div className="px-4 mt-5 flex items-center gap-2">
          <div className="flex-1 -mx-1 px-1 overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 min-w-max">
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <button
                    key={f.key}
                    onClick={() => {
                      setFilter(f.key);
                      setIndex(0);
                    }}
                    className={
                      "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 " +
                      (active
                        ? "bg-slate-900 text-white shadow-pop"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200")
                    }
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-1 p-1 rounded-full bg-slate-100">
            <button
              onClick={() => setView("stack")}
              aria-label="Vue stack"
              className={
                "w-8 h-8 rounded-full flex items-center justify-center transition " +
                (view === "stack" ? "bg-white text-primary shadow-sm" : "text-slate-500")
              }
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("grid")}
              aria-label="Vue grille"
              className={
                "w-8 h-8 rounded-full flex items-center justify-center transition " +
                (view === "grid" ? "bg-white text-primary shadow-sm" : "text-slate-500")
              }
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Saved indicator */}
        {savedIds.length > 0 && (
          <div className="px-4 mt-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 text-amber-700 text-[11px] font-semibold">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              {savedIds.length} créateur{savedIds.length > 1 ? "s" : ""} sauvegardé
              {savedIds.length > 1 ? "s" : ""}
            </div>
          </div>
        )}

        {/* Main content */}
        <AnimatePresence mode="wait">
          {view === "stack" ? (
            <motion.div
              key="stack"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 mt-5"
            >
              <div className="relative h-[480px]">
                {next && (
                  <div
                    key={"bg-" + next.id}
                    className="absolute inset-x-4 top-4 bottom-0 rounded-3xl bg-white shadow-card border border-slate-100 scale-[0.97] opacity-70"
                    aria-hidden
                  />
                )}
                {current && (
                  <SwipeCard
                    key={current.id + "-" + index}
                    creator={current}
                    onSkip={goNext}
                    onSend={() => openModal(current)}
                  />
                )}
              </div>
              <div className="mt-5 flex items-center justify-center gap-5">
                <ActionButton
                  label="Passer"
                  onClick={goNext}
                  className="bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"
                >
                  <X className="w-6 h-6" />
                </ActionButton>
                <ActionButton
                  label="Sauvegarder"
                  onClick={saveCurrent}
                  className="bg-amber-400 text-white shadow-pop hover:bg-amber-500"
                  large
                >
                  <Star className="w-7 h-7 fill-white" />
                </ActionButton>
                <ActionButton
                  label="Envoyer une Opportunity Card"
                  onClick={() => current && openModal(current)}
                  className="bg-accent text-white shadow-pop hover:bg-accent-600"
                >
                  <Send className="w-6 h-6" />
                </ActionButton>
              </div>
              <p className="mt-4 text-center text-[11px] text-slate-400">
                Swipe, skip ou envoie une Opp Card — le créateur reste libre d'accepter.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="px-4 mt-5 grid grid-cols-2 gap-3"
            >
              {filtered.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden flex flex-col"
                >
                  <div className="relative h-24 overflow-hidden">
                    <img
                      src={c.cover}
                      alt={c.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <div className="absolute left-2 bottom-2 right-2 flex items-end gap-2">
                      <Avatar src={c.avatar} size={36} ring verified={c.verified} />
                      <div className="min-w-0">
                        <div className="text-white text-[11px] font-bold truncate">
                          {c.name}
                        </div>
                        <div className="text-white/80 text-[10px] truncate">{c.handle}</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 flex-1 flex flex-col gap-2">
                    <div className="flex items-center gap-1 text-[10px] text-slate-500">
                      <MapPin className="w-3 h-3" />
                      {c.city}
                      <span className="mx-1">·</span>
                      <span className="font-semibold text-slate-700">{c.level}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                      <span className="inline-flex items-center gap-0.5 font-semibold text-slate-700">
                        {formatFollowers(c.followers)}
                      </span>
                      <span>followers</span>
                    </div>
                    <button
                      onClick={() => openModal(c)}
                      className="mt-auto w-full py-2 rounded-full bg-accent text-white text-xs font-bold hover:bg-accent-600 transition inline-flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Opp Card
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Opp Card modal */}
      <AnimatePresence>
        {modalCreator && (
          <OppCardModal
            creator={modalCreator}
            onClose={() => setModalCreator(null)}
            onSent={() => {
              setModalCreator(null);
              goNext();
              window.setTimeout(() => {
                window.alert("Opportunity Card envoyée 🚀");
              }, 200);
            }}
          />
        )}
      </AnimatePresence>
    </AppShell>
  );
}

/* ------------------------------- Components ------------------------------- */

function ActionButton({
  children,
  onClick,
  label,
  className = "",
  large = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  className?: string;
  large?: boolean;
}) {
  const size = large ? "w-16 h-16" : "w-14 h-14";
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`${size} rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 ${className}`}
    >
      {children}
    </button>
  );
}

function SwipeCard({
  creator,
  onSkip,
  onSend,
}: {
  creator: Creator;
  onSkip: () => void;
  onSend: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, x: -180, rotate: -8 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.4}
      onDragEnd={(_, info) => {
        if (info.offset.x < -120) onSkip();
        else if (info.offset.x > 120) onSend();
      }}
      whileDrag={{ rotate: 0 }}
      className="absolute inset-0 rounded-3xl overflow-hidden shadow-pop bg-white cursor-grab active:cursor-grabbing"
    >
      <div className="relative h-full w-full">
        <img
          src={creator.cover}
          alt={creator.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-[10px] font-bold uppercase tracking-wide text-slate-800">
            <Sparkles className="w-3 h-3 text-accent" /> {creator.level}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500/90 backdrop-blur text-[10px] font-bold uppercase tracking-wide text-white">
            <ShieldCheck className="w-3 h-3" /> {creator.reliability}% fiable
          </span>
        </div>

        {/* Bottom infos */}
        <div className="absolute left-0 right-0 bottom-0 p-5 text-white">
          <div className="flex items-center gap-3">
            <Avatar src={creator.avatar} size={54} ring verified={creator.verified} />
            <div className="min-w-0">
              <div className="font-display font-extrabold text-xl leading-tight truncate">
                {creator.name}
              </div>
              <div className="text-white/80 text-xs truncate">{creator.handle}</div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur">
              <MapPin className="w-3 h-3" /> {creator.city}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur">
              {creator.category}
            </span>
            {creator.niches.slice(0, 2).map((n) => (
              <span
                key={n}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur"
              >
                {n}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <Stat
              icon={<Users className="w-3.5 h-3.5" />}
              value={formatFollowers(creator.followers)}
              label="followers"
            />
            <Stat
              icon={<ShieldCheck className="w-3.5 h-3.5" />}
              value={`${creator.reliability}%`}
              label="fiabilité"
            />
            <Stat
              icon={<Briefcase className="w-3.5 h-3.5" />}
              value={String(creator.stats.collabs)}
              label="collabs"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-white/15 backdrop-blur p-2 text-center">
      <div className="flex items-center justify-center gap-1 text-white/80">{icon}</div>
      <div className="font-display font-bold text-sm leading-tight">{value}</div>
      <div className="text-[10px] text-white/70">{label}</div>
    </div>
  );
}

function OppCardModal({
  creator,
  onClose,
  onSent,
}: {
  creator: Creator;
  onClose: () => void;
  onSent: () => void;
}) {
  const [brief, setBrief] = useState("");
  const [type, setType] = useState<OppType>("sponsoring");
  const [budget, setBudget] = useState("");

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-[2px]"
        aria-hidden
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        role="dialog"
        aria-label="Envoyer une Opportunity Card"
        className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-xl bg-white rounded-t-[28px] shadow-pop p-5 pb-8"
      >
        <div className="mx-auto w-10 h-1.5 rounded-full bg-slate-200 mb-4" />
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-lg text-slate-900">
            Envoyer une Opportunity Card
          </h2>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-lavender mb-4">
          <Avatar src={creator.avatar} size={48} ring verified={creator.verified} />
          <div className="min-w-0">
            <div className="font-display font-bold text-sm text-slate-900 truncate">
              {creator.name}
            </div>
            <div className="text-[11px] text-slate-500 truncate">
              {creator.handle} · {creator.city}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Brief rapide
            </label>
            <textarea
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              rows={3}
              placeholder="Décris en 1-2 phrases l'opportunité et ce que tu recherches…"
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Type d'opportunité
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { k: "sponsoring", l: "Sponsoring" },
                  { k: "collab", l: "Collab" },
                  { k: "grant", l: "Grant" },
                ] as { k: OppType; l: string }[]
              ).map((o) => {
                const active = type === o.k;
                return (
                  <button
                    key={o.k}
                    onClick={() => setType(o.k)}
                    className={
                      "py-2.5 rounded-2xl text-xs font-semibold transition " +
                      (active
                        ? "bg-primary text-white shadow-pop"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200")
                    }
                  >
                    {o.l}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Budget (optionnel)
            </label>
            <div className="relative">
              <Wallet className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                type="text"
                inputMode="numeric"
                placeholder="ex: 800 TND"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-5 mt-4 border-t border-slate-100">
          <Button variant="ghost" block onClick={onClose}>
            Annuler
          </Button>
          <Button
            variant="accent"
            block
            icon={<Send className="w-4 h-4" />}
            onClick={onSent}
          >
            Envoyer
          </Button>
        </div>
      </motion.div>
    </>
  );
}
