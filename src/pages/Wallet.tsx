import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Settings,
  ArrowUpRight,
  Send,
  Plus,
  Minus,
  Clock,
  CheckCircle2,
  Sparkles,
  Wallet as WalletIcon,
  Banknote,
  CreditCard,
  ChevronRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { clsx } from "clsx";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import { transactions } from "../data/mockData";
import type { Transaction } from "../types";

type TabKey = "all" | "in" | "out" | "pending";

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

function methodColor(method: Transaction["method"]) {
  if (method === "D17") return "bg-primary/10 text-primary";
  if (method === "Flouci") return "bg-accent/10 text-accent";
  return "bg-slate-100 text-slate-700";
}

function statusChip(status: Transaction["status"]) {
  if (status === "pending")
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
        <Clock className="w-3 h-3" /> En attente
      </span>
    );
  if (status === "processing")
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
        <Clock className="w-3 h-3" /> En cours
      </span>
    );
  return null;
}

export default function WalletPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabKey>("all");

  const totalEarned = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "in" && t.status === "completed")
        .reduce((sum, t) => sum + t.amount, 0),
    []
  );

  const totalPending = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "in" && t.status === "pending")
        .reduce((sum, t) => sum + t.amount, 0),
    []
  );

  const monthIn = 450;
  const monthFees = 24;
  const monthNet = monthIn - monthFees;

  // Afficher 1250 TND comme dans les captures (hero card)
  const heroTarget = 1250;
  const displayAmount = useCountUp(heroTarget);

  const filtered = useMemo(() => {
    if (tab === "all") return transactions;
    if (tab === "in") return transactions.filter((t) => t.type === "in");
    if (tab === "out") return transactions.filter((t) => t.type === "out");
    return transactions.filter((t) => t.status !== "completed");
  }, [tab]);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: "Tout" },
    { key: "in", label: "Revenus" },
    { key: "out", label: "Dépenses" },
    { key: "pending", label: "En attente" },
  ];

  return (
    <AppShell>
      <TopBar
        title="Portefeuille"
        back={false}
        right={
          <Link
            to="/settings"
            aria-label="Paramètres"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition"
          >
            <Settings className="w-5 h-5" />
          </Link>
        }
      />

      <div className="pt-2 pb-8 safe-bottom">
        {/* Hero card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 relative overflow-hidden rounded-3xl p-6 bg-hero-gradient text-white shadow-pop"
        >
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-accent/30 blur-3xl" aria-hidden />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
                <WalletIcon className="w-4 h-4 text-white" />
              </div>
              <p className="text-sm font-medium text-white/70">Total gagné</p>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider bg-white/15 text-white px-2.5 py-1 rounded-full">
              Vérifié
            </span>
          </div>

          <div className="relative mt-3 flex items-baseline gap-2">
            <motion.span
              key={displayAmount}
              className="font-display font-bold text-5xl leading-none tracking-tight text-white"
            >
              {displayAmount.toLocaleString("fr-FR")}
            </motion.span>
            <span className="font-display font-semibold text-xl text-white/80">TND</span>
          </div>

          <p className="relative mt-3 text-sm text-white/75">
            +{totalPending} TND en attente · 2 paiements cette semaine
          </p>

          <div className="relative mt-6 flex items-center gap-3">
            <button
              onClick={() => alert("Retrait initié — fonds sur ton compte sous 24h.")}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold rounded-full py-3 text-sm active:scale-[0.97] transition"
            >
              <ArrowUpRight className="w-4 h-4" /> Retirer
            </button>
            <button
              onClick={() => alert("Envoi de fonds — choisis un contact.")}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-xl border border-white/20 text-white font-semibold rounded-full py-3 text-sm active:scale-[0.97] transition"
            >
              <Send className="w-4 h-4" /> Envoyer
            </button>
          </div>

          <p className="relative mt-4 text-[11px] text-white/60">
            Équivalent total historique · {totalEarned} TND complétés
          </p>
        </motion.section>

        {/* Stats rapides */}
        <section className="mx-4 mt-4 grid grid-cols-3 gap-2">
          <StatCard
            label="Ce mois"
            value={`+${monthIn}`}
            unit="TND"
            trend="up"
            tone="emerald"
          />
          <StatCard
            label="Commissions"
            value={`-${monthFees}`}
            unit="TND"
            trend="down"
            tone="rose"
          />
          <StatCard label="Net" value={`+${monthNet}`} unit="TND" trend="up" tone="primary" />
        </section>

        {/* Tabs */}
        <section className="mt-6 px-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none -mx-1 px-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={clsx(
                  "flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition",
                  tab === t.key
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </section>

        {/* Méthodes de paiement */}
        <section className="mt-6">
          <div className="flex items-center justify-between px-4">
            <h2 className="font-display font-bold text-base text-slate-900">Méthodes de paiement</h2>
            <button
              onClick={() => alert("Gérer mes moyens de paiement")}
              className="text-xs font-semibold text-primary"
            >
              Gérer
            </button>
          </div>

          <div className="mt-3 flex items-stretch gap-3 overflow-x-auto scrollbar-none px-4 pb-1">
            <MethodCard
              name="D17"
              hint="Activé · ****4521"
              iconBg="bg-primary"
              badge="Par défaut"
            >
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white font-display font-bold text-sm">
                D17
              </div>
            </MethodCard>

            <MethodCard
              name="Flouci"
              hint="Activé · sden@gmail.com"
              iconBg="bg-accent"
            >
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
            </MethodCard>

            <MethodCard
              name="Virement bancaire"
              hint="Ajouter →"
              iconBg="bg-slate-900"
              muted
            >
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-white">
                <Banknote className="w-5 h-5" />
              </div>
            </MethodCard>
          </div>
        </section>

        {/* Historique */}
        <section className="mt-6">
          <div className="flex items-center justify-between px-4">
            <h2 className="font-display font-bold text-base text-slate-900">Historique</h2>
            <span className="text-xs text-slate-500">{filtered.length} transactions</span>
          </div>

          <ul className="mt-3 px-4 space-y-2">
            {filtered.length === 0 && (
              <li className="card text-center text-sm text-slate-500">Aucune transaction ici.</li>
            )}
            {filtered.map((t, i) => (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                className="card flex items-center gap-3 !p-3"
              >
                <div
                  className={clsx(
                    "w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0",
                    t.type === "in" ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-600"
                  )}
                >
                  {t.type === "in" ? <Plus className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-slate-900 truncate">{t.title}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-slate-500">{t.date}</span>
                    <span className="text-slate-300 text-[11px]">·</span>
                    <span
                      className={clsx(
                        "inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full",
                        methodColor(t.method)
                      )}
                    >
                      {t.method}
                    </span>
                    {statusChip(t.status)}
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p
                    className={clsx(
                      "font-display font-bold text-base",
                      t.type === "in" ? "text-emerald-600" : "text-slate-700"
                    )}
                  >
                    {t.type === "in" ? "+" : "-"}
                    {t.amount} <span className="text-xs">TND</span>
                  </p>
                  {t.status === "completed" && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 justify-end">
                      <CheckCircle2 className="w-3 h-3" /> Réglé
                    </span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* CTA Premium */}
        <section className="mx-4 mt-6">
          <button
            onClick={() => navigate("/premium")}
            className="w-full rounded-3xl p-5 bg-slate-900 text-white text-left flex items-center gap-4 shadow-pop active:scale-[0.99] transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-sm">Débloquer le virement express &lt; 2h</p>
              <p className="text-xs text-white/70 mt-0.5">
                Avec Premium, tes gains atterrissent plus vite. Zéro attente.
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </button>
          <p className="text-[11px] text-slate-400 text-center mt-3">
            Les paiements sont sécurisés par CreatorCollab · D17 · Flouci
          </p>
        </section>

        <Button
          variant="accent"
          size="sm"
          block
          className="mx-4 mt-4 !w-auto"
          onClick={() => navigate("/payment/t1")}
        >
          Tester un paiement sortant
        </Button>
      </div>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  unit,
  trend,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  trend: "up" | "down";
  tone: "emerald" | "rose" | "primary";
}) {
  const toneBg =
    tone === "emerald"
      ? "from-emerald-50 to-emerald-100/40 text-emerald-700"
      : tone === "rose"
      ? "from-rose-50 to-rose-100/40 text-rose-700"
      : "from-indigo-50 to-indigo-100/40 text-primary";
  return (
    <div className={clsx("rounded-2xl border border-slate-100 p-3 bg-gradient-to-br", toneBg)}>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </span>
        {trend === "up" ? (
          <TrendingUp className="w-3.5 h-3.5 opacity-70" />
        ) : (
          <TrendingDown className="w-3.5 h-3.5 opacity-70" />
        )}
      </div>
      <p className="mt-1 font-display font-bold text-lg leading-none">
        {value} <span className="text-[11px] font-semibold opacity-70">{unit}</span>
      </p>
    </div>
  );
}

function MethodCard({
  name,
  hint,
  iconBg,
  badge,
  muted,
  children,
}: {
  name: string;
  hint: string;
  iconBg: string;
  badge?: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "min-w-[220px] rounded-3xl p-4 text-white shadow-pop flex-shrink-0 relative overflow-hidden",
        muted ? "bg-gradient-to-br from-slate-700 to-slate-900" : iconBg,
        !muted && "bg-gradient-to-br",
        !muted && iconBg === "bg-primary" && "from-primary to-primary-700",
        !muted && iconBg === "bg-accent" && "from-accent to-accent-600"
      )}
    >
      <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <div className="relative flex items-center justify-between">
        {children}
        {badge && (
          <span className="text-[10px] font-semibold bg-white/20 text-white px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <p className="relative mt-6 font-display font-bold text-base">{name}</p>
      <p className="relative text-xs text-white/75 mt-0.5">{hint}</p>
    </div>
  );
}
