import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Clock,
  Users,
  ArrowRight,
  Sparkles,
  Trophy,
  Building2,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import { grants } from "../data/mockData";
import type { Grant } from "../types";

type Tab = "open" | "closing-soon" | "mine" | "won";

const TABS: { key: Tab; label: string }[] = [
  { key: "open", label: "Ouverts" },
  { key: "closing-soon", label: "Clôturent bientôt" },
  { key: "mine", label: "Mes candidatures" },
  { key: "won", label: "Remportés" },
];

const BRAND_COLORS = [
  "bg-gradient-to-br from-orange-400 to-accent",
  "bg-gradient-to-br from-sky-400 to-primary",
  "bg-gradient-to-br from-amber-500 to-rose-500",
  "bg-gradient-to-br from-violet-500 to-primary-600",
];

const statusMeta: Record<
  Grant["status"],
  { label: string; classes: string; pulse?: boolean }
> = {
  open: {
    label: "Ouvert",
    classes: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  },
  "closing-soon": {
    label: "Clôture bientôt",
    classes: "bg-amber-100 text-amber-700 ring-amber-200",
    pulse: true,
  },
  closed: {
    label: "Clôturé",
    classes: "bg-slate-100 text-slate-500 ring-slate-200",
  },
};

function BrandLogo({ brand, logo, idx }: { brand: string; logo: string; idx: number }) {
  const initials = brand
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  if (logo) {
    return (
      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
        <img
          src={logo}
          alt={brand}
          className="w-full h-full object-contain"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    );
  }
  return (
    <div
      className={`w-12 h-12 rounded-2xl ${
        BRAND_COLORS[idx % BRAND_COLORS.length]
      } text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-soft`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

export default function GrantsPage() {
  const nav = useNavigate();
  const [tab, setTab] = useState<Tab>("open");

  const list = useMemo<Grant[]>(() => {
    if (tab === "open") return grants.filter((g) => g.status === "open");
    if (tab === "closing-soon")
      return grants.filter((g) => g.status === "closing-soon");
    if (tab === "mine") return grants.slice(0, 2);
    if (tab === "won") return grants.filter((g) => g.status === "closed");
    return grants;
  }, [tab]);

  return (
    <AppShell>
      <TopBar
        back={false}
        title="Creator Grants"
        right={
          <button
            onClick={() =>
              alert(
                "Les Creator Grants sont des appels à projets financés par des marques. Tu gardes 100% de ta propriété intellectuelle."
              )
            }
            aria-label="Aide Creator Grants"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 active:scale-95 transition"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        }
      />

      {/* Hero banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-2 mx-4 rounded-3xl p-5 overflow-hidden bg-coral-gradient text-white shadow-pop"
      >
        <div
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div
          className="absolute -left-8 -bottom-10 w-32 h-32 rounded-full bg-white/10 blur-xl"
          aria-hidden
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> BRAND-FUNDED
          </span>
          <h2 className="mt-3 font-display font-bold text-2xl leading-tight">
            Des marques soutiennent ta créativité
          </h2>
          <p className="mt-1.5 text-white/85 text-sm">
            Tu gardes 100% de ta propriété intellectuelle.
          </p>
          <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-white/95 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
              2,5M TND distribués
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" aria-hidden />
            <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
              47 lauréats
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" aria-hidden />
            <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
              12 marques
            </span>
          </div>
        </div>
      </motion.section>

      {/* Tabs */}
      <div className="mt-4 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {t.key === "won" && <Trophy className="w-3.5 h-3.5" />}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Liste grants */}
      <section className="mt-4 px-4 flex flex-col gap-3">
        {list.length === 0 && (
          <div className="text-center py-16 text-slate-500 text-sm">
            Rien à afficher ici pour l'instant. Reviens vite !
          </div>
        )}

        {list.map((g, i) => {
          const st = statusMeta[g.status];
          const isClosed = g.status === "closed";
          return (
            <motion.article
              key={g.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: i * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => nav(`/grants/${g.id}`)}
              className="bg-white rounded-3xl p-5 shadow-card border border-slate-100 active:scale-[0.99] transition cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <BrandLogo brand={g.brand} logo={g.brandLogo} idx={i} />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                      Sponsorisé par
                    </p>
                    <p className="font-semibold text-slate-900 truncate">
                      {g.brand}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ring-4 ${st.classes}`}
                >
                  {st.pulse && (
                    <span className="relative flex w-2 h-2" aria-hidden>
                      <span className="absolute inset-0 rounded-full bg-amber-500 animate-ping opacity-75" />
                      <span className="relative rounded-full w-2 h-2 bg-amber-500" />
                    </span>
                  )}
                  {st.label}
                </span>
              </div>

              {/* Titre */}
              <h3 className="mt-4 font-display font-bold text-lg text-slate-900 leading-snug">
                {g.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                {g.description}
              </p>

              {/* Thème chip */}
              <div className="mt-3">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-lavender text-primary text-xs font-semibold">
                  <Sparkles className="w-3 h-3" />
                  {g.theme}
                </span>
              </div>

              {/* Footer stats */}
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 flex-wrap">
                <span className="font-bold text-slate-900 text-sm">
                  {g.budget}
                </span>
                <span
                  className="w-1 h-1 rounded-full bg-slate-300"
                  aria-hidden
                />
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {g.deadline}
                </span>
                <span
                  className="w-1 h-1 rounded-full bg-slate-300"
                  aria-hidden
                />
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {g.applicants} candidats
                </span>
              </div>

              {/* Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {g.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-4 flex justify-end">
                {isClosed ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      nav(`/grants/${g.id}`);
                    }}
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Voir les lauréats
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      nav(`/grants/${g.id}`);
                    }}
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Voir l'appel
                  </Button>
                )}
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Section brand CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 mx-4 mb-8 rounded-3xl p-5 bg-gradient-to-br from-primary via-primary-600 to-indigo-700 text-white shadow-pop relative overflow-hidden safe-bottom"
      >
        <div
          className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl"
          aria-hidden
        />
        <div className="relative flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6" aria-hidden />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-bold text-lg leading-tight">
              Tu es une marque ?
            </h3>
            <p className="mt-1 text-white/85 text-sm">
              Propose un grant — <span className="font-bold">10% de frais de gestion</span> seulement, on s'occupe du reste.
            </p>
            <div className="mt-3">
              <button
                onClick={() => nav("/brand")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-primary text-sm font-semibold shadow-soft active:scale-95 transition"
              >
                Créer un grant
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    </AppShell>
  );
}
