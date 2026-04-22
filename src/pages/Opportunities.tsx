import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Plus,
  Zap,
  MapPin,
  Users,
  Wallet,
  Sparkles,
  Filter,
  ArrowRight,
  Flame,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import { opportunities, creators } from "../data/mockData";
import type { Opportunity } from "../types";

type Filter = "all" | "urgent" | "paid" | "organic" | "mine";

const FILTERS: { key: Filter; label: string; dot?: boolean }[] = [
  { key: "all", label: "Tout" },
  { key: "urgent", label: "Urgent", dot: true },
  { key: "paid", label: "Payées" },
  { key: "organic", label: "Organiques" },
  { key: "mine", label: "Mes candidatures" },
];

const CITIES = ["Toutes villes", "Tunis", "Sfax", "Sousse", "Monastir", "Bizerte"];
const BUDGETS = ["Tous budgets", "< 300 TND", "300-600 TND", "> 600 TND", "Organique"];

const typeMeta: Record<
  Opportunity["type"],
  { label: string; bg: string; text: string; ring: string }
> = {
  urgent: {
    label: "URGENT",
    bg: "bg-accent",
    text: "text-white",
    ring: "ring-accent/30",
  },
  paid: {
    label: "PAID",
    bg: "bg-emerald-500",
    text: "text-white",
    ring: "ring-emerald-200",
  },
  organic: {
    label: "ORGANIC",
    bg: "bg-violet-500",
    text: "text-white",
    ring: "ring-violet-200",
  },
  collab: {
    label: "COLLAB",
    bg: "bg-primary",
    text: "text-white",
    ring: "ring-primary/30",
  },
};

export default function OpportunitiesPage() {
  const nav = useNavigate();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const [city, setCity] = useState(CITIES[0]);
  const [budget, setBudget] = useState(BUDGETS[0]);

  const filtered = useMemo(() => {
    let list = opportunities;
    if (activeFilter === "mine") {
      list = list.slice(0, 2);
    } else if (activeFilter !== "all") {
      list = list.filter((o) => o.type === activeFilter);
    }
    if (city !== CITIES[0]) list = list.filter((o) => o.city === city);
    if (budget !== BUDGETS[0]) {
      list = list.filter((o) => {
        if (budget === "Organique") return o.type === "organic";
        const nums = o.budget.match(/\d+/g)?.map(Number) ?? [];
        const max = nums.length ? Math.max(...nums) : 0;
        if (budget === "< 300 TND") return max > 0 && max < 300;
        if (budget === "300-600 TND") return max >= 300 && max <= 600;
        if (budget === "> 600 TND") return max > 600;
        return true;
      });
    }
    return list;
  }, [activeFilter, city, budget]);

  const creatorOf = (id: string) =>
    creators.find((c) => c.id === id) ?? creators[0];

  return (
    <AppShell>
      <TopBar
        back={false}
        title="Opportunités"
        right={
          <button
            onClick={() => nav("/create")}
            aria-label="Publier une opportunité"
            className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shadow-pop active:scale-95 transition"
          >
            <Plus className="w-5 h-5" />
          </button>
        }
      />

      {/* Hero banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-2 mx-4 rounded-3xl p-5 overflow-hidden bg-gradient-to-br from-accent via-accent-600 to-rose-500 text-white shadow-pop"
      >
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-xl" aria-hidden />
        <div className="absolute -right-4 -bottom-6 w-24 h-24 rounded-full bg-white/10 blur-lg" aria-hidden />
        <div className="relative flex items-start gap-4">
          <div className="flex-1">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-accent text-[11px] font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" /> CREATOR-FIRST
            </span>
            <h2 className="mt-3 font-display font-bold text-xl leading-tight">
              Trouve ta prochaine collab en 2 clics
            </h2>
            <p className="mt-1 text-white/85 text-[13px]">
              Des opps postées par des créateurs, pour des créateurs. Yeee.
            </p>
          </div>
          <div className="shrink-0 w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Flame className="w-8 h-8" aria-hidden />
          </div>
        </div>
      </motion.section>

      {/* Tabs pills */}
      <div className="mt-4 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          {FILTERS.map((f) => {
            const active = activeFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {f.dot && (
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                    <span className="relative rounded-full w-2 h-2 bg-accent" />
                  </span>
                )}
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Chips filtre ville + budget */}
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
          <div className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-lavender text-primary text-xs font-semibold">
            <Filter className="w-3.5 h-3.5" />
            Filtres
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:border-primary"
            aria-label="Filtrer par ville"
          >
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 focus:outline-none focus:border-primary"
            aria-label="Filtrer par budget"
          >
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Liste des cards */}
      <section className="mt-4 px-4 pb-32 flex flex-col gap-3">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-500 text-sm">
            Aucune opportunité pour ce filtre. Reviens plus tard !
          </div>
        )}

        {filtered.map((opp, i) => {
          const c = creatorOf(opp.creatorId);
          const meta = typeMeta[opp.type];
          return (
            <motion.article
              key={opp.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => nav(`/opportunities/${opp.id}`)}
              className="relative bg-white rounded-3xl p-4 shadow-card border border-slate-100 active:scale-[0.99] transition cursor-pointer"
            >
              <span
                className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider ${meta.bg} ${meta.text} ring-4 ${meta.ring}`}
              >
                {meta.label}
              </span>

              {/* Header créateur */}
              <div className="flex items-center gap-3 pr-20">
                <Avatar src={c.avatar} size={40} alt={c.name} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="font-semibold text-sm text-slate-900 truncate">
                      {c.name}
                    </p>
                    {c.verified && (
                      <span className="text-primary text-[10px]" aria-hidden>
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {c.handle} · {opp.createdAt}
                  </p>
                </div>
              </div>

              {/* Titre + desc */}
              <h3 className="mt-3 font-display font-bold text-lg text-slate-900 leading-snug">
                {opp.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                {opp.description}
              </p>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {opp.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-surface-lavender text-primary text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 min-w-0 flex-wrap">
                  <span className="font-bold text-slate-900 inline-flex items-center gap-1">
                    <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                    {opp.budget}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {opp.city}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {opp.applicants} candidats
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nav(`/opportunities/${opp.id}`);
                  }}
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-semibold shadow-pop active:scale-95 transition"
                >
                  Candidater
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Floating publish button */}
      <button
        onClick={() => nav("/create")}
        className="fixed bottom-28 right-4 md:right-[calc(50%-18rem)] z-20 inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-accent to-accent-600 text-white font-semibold shadow-pop active:scale-95 transition safe-bottom"
      >
        <Zap className="w-4 h-4" />
        Publier une opp
      </button>
    </AppShell>
  );
}
