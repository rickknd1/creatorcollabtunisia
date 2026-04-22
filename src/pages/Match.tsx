import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MoreHorizontal,
  Palette,
  MessageSquare,
  Heart,
  Users,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import ScoreRing from "../components/ui/ScoreRing";
import { creators } from "../data/mockData";

const EASE = [0.16, 1, 0.3, 1] as const;

type Dimension = {
  key: "style" | "tone" | "values" | "audience";
  label: string;
  desc: string;
  icon: typeof Palette;
  color: string;
  bg: string;
};

const DIMENSIONS: Dimension[] = [
  {
    key: "style",
    label: "Style artistique",
    desc: "Vos deux esthétiques se complètent à merveille",
    icon: Palette,
    color: "#4F46E5",
    bg: "bg-primary/10",
  },
  {
    key: "tone",
    label: "Ton & voix",
    desc: "Même énergie chaleureuse dans vos contenus",
    icon: MessageSquare,
    color: "#F75C5C",
    bg: "bg-accent/10",
  },
  {
    key: "values",
    label: "Valeurs communes",
    desc: "Passion partagée pour la création locale",
    icon: Heart,
    color: "#10B981",
    bg: "bg-emerald-500/10",
  },
  {
    key: "audience",
    label: "Audience compatible",
    desc: "18-30 ans, Tunis & Sfax · très fort overlap",
    icon: Users,
    color: "#8B5CF6",
    bg: "bg-violet-500/10",
  },
];

const REASONS = [
  "Vous partagez la passion des couleurs chaudes et de la lumière naturelle",
  "Même audience 18-30 ans, ciblée Tunis + Sfax, fort engagement",
  "Rythme de publication compatible : 2-3 posts / semaine",
];

export default function MatchPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();

  const creator = creators.find((c) => c.id === id) ?? creators[0];
  const score = creator.compatibility ?? 94;
  const breakdown = creator.breakdown;

  return (
    <AppShell hideTabBar>
      <div className="relative min-h-screen bg-surface-cream flex flex-col">
        {/* Top bar transparent par-dessus le hero */}
        <div className="absolute top-0 left-0 right-0 z-30">
          <TopBar
            back
            transparent
            right={
              <button
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center text-white active:scale-95 transition"
                aria-label="Plus d'options"
                onClick={() => alert("Menu (bientôt)")}
              >
                <MoreHorizontal className="w-5 h-5" />
              </button>
            }
          />
        </div>

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative bg-hero-gradient text-white rounded-b-[2.5rem] pt-16 pb-28 px-6 overflow-hidden"
        >
          {/* décorations */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-accent/30 blur-3xl" aria-hidden />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
            className="relative flex justify-center mb-5"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              IA Chimie Créative
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
            className="relative flex justify-center"
          >
            <div className="p-1 rounded-full bg-white/30 backdrop-blur ring-4 ring-white/60">
              <Avatar src={creator.avatar} alt={creator.name} size={120} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.25 }}
            className="relative text-center mt-4"
          >
            <h1 className="font-display font-bold text-3xl text-white">{creator.name}</h1>
            <p className="text-white/80 text-sm mt-1">
              {creator.handle} · {creator.city}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.35 }}
            className="relative flex flex-wrap justify-center gap-2 mt-4"
          >
            {creator.niches.map((n) => (
              <span
                key={n}
                className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-[11px] font-semibold text-white"
              >
                {n}
              </span>
            ))}
          </motion.div>
        </motion.section>

        {/* Contenu */}
        <div className="flex-1 px-5 pb-40 -mt-20 space-y-5 relative z-10">
          {/* Score ring card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.3 }}
            className="card p-6 text-center"
          >
            <div className="flex justify-center">
              <ScoreRing value={score} size={200} stroke={14} color="#F75C5C" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: 1.1 }}
              className="mt-5"
            >
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-white text-sm font-bold shadow-pop">
                Compatibilité Exceptionnelle
                <span aria-hidden>🔥</span>
              </span>
            </motion.div>
            <p className="text-slate-500 text-xs mt-3">
              Basé sur 4 dimensions clés analysées par l'IA
            </p>
          </motion.div>

          {/* Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.45 }}
            className="card p-5"
          >
            <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
              Analyse par dimension
            </h2>
            <div className="space-y-5">
              {DIMENSIONS.map((d, i) => {
                const value = breakdown[d.key];
                const Icon = d.icon;
                return (
                  <motion.div
                    key={d.key}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.55 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-2xl ${d.bg} flex items-center justify-center shrink-0`}
                          style={{ color: d.color }}
                        >
                          <Icon className="w-4.5 h-4.5" strokeWidth={2.25} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {d.label}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">{d.desc}</p>
                        </div>
                      </div>
                      <span
                        className="font-display font-bold text-base tabular-nums"
                        style={{ color: d.color }}
                      >
                        {value}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: 1, ease: EASE, delay: 0.7 + i * 0.12 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: d.color }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Pourquoi ce match */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.9 }}
            className="card p-5"
          >
            <h2 className="font-display font-bold text-lg text-slate-900 mb-1">
              Pourquoi ce match ?
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Shoufni, voici ce qui rend ce duo spécial
            </p>
            <ul className="space-y-3">
              {REASONS.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 1.0 + i * 0.08 }}
                  className="flex gap-3"
                >
                  <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent text-white text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">{r}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Portfolio preview */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 1.15 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-lg text-slate-900">
                Aperçu portfolio
              </h2>
              <span className="chip-primary">{creator.portfolio.length} œuvres</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {creator.portfolio.slice(0, 3).map((p) => (
                <div
                  key={p.id}
                  className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 group"
                >
                  <img
                    src={p.cover}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <p className="absolute bottom-1.5 left-1.5 right-1.5 text-[10px] font-semibold text-white leading-tight line-clamp-2">
                    {p.title}
                  </p>
                </div>
              ))}
              {creator.portfolio.length < 3 &&
                Array.from({ length: 3 - creator.portfolio.length }).map((_, i) => (
                  <div
                    key={`ph-${i}`}
                    className="aspect-square rounded-2xl bg-slate-100"
                    aria-hidden
                  />
                ))}
            </div>
            <button
              onClick={() => nav(`/creator/${creator.id}`)}
              className="mt-4 w-full flex items-center justify-center gap-1.5 text-sm font-semibold text-primary py-2 rounded-2xl hover:bg-primary/5 transition"
            >
              Voir le profil complet
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Actions bottom sticky */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl z-40 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-5 pt-4 pb-6 safe-bottom-sm"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 16px)" }}
        >
          <div className="flex gap-3">
            <button
              onClick={() => nav(-1)}
              className="btn-ghost flex-1 !py-3.5"
              aria-label="Passer ce créateur"
            >
              Passer
            </button>
            <button
              onClick={() => nav("/create/collab")}
              className="btn-accent flex-[1.6] !py-3.5"
              aria-label="Proposer une collaboration"
            >
              Proposer une collab
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
