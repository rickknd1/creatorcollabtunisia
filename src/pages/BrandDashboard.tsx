import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  Award,
  Sparkles,
  BarChart3,
  BadgeCheck,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Users,
  Send,
  CheckCircle2,
  XCircle,
  Hourglass,
  CreditCard,
  FileText,
  MapPin,
  TrendingUp,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { creators, grants, impactStats } from "../data/mockData";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.05 * i,
      ease: easeOutExpo,
    },
  }),
};

type OppCardStatus = "pending" | "accepted" | "refused";

const oppCardsSent: {
  creatorId: string;
  status: OppCardStatus;
  deadline: string;
  project: string;
}[] = [
  { creatorId: "c1", status: "accepted", deadline: "3 mai 2026", project: "Série Ramadan Orange" },
  { creatorId: "c6", status: "pending", deadline: "28 avr. 2026", project: "Branding Boutique Pop-up" },
  { creatorId: "c4", status: "pending", deadline: "5 mai 2026", project: "Visuels IA Neo-Tunis" },
  { creatorId: "c3", status: "refused", deadline: "—", project: "Shooting campagne mode" },
];

const statusConfig: Record<
  OppCardStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  pending: {
    label: "En attente",
    className: "bg-amber-50 text-amber-700 border-amber-100",
    icon: Hourglass,
  },
  accepted: {
    label: "Acceptée",
    className: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: CheckCircle2,
  },
  refused: {
    label: "Refusée",
    className: "bg-rose-50 text-rose-700 border-rose-100",
    icon: XCircle,
  },
};

const myGrants = grants.slice(0, 3);

const quickActions: {
  title: string;
  subtitle: string;
  icon: typeof Award;
  iconBg: string;
  iconColor: string;
  route?: string;
  action?: () => void;
}[] = [];

function formatReach(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(".0", "")}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return `${n}`;
}

export default function BrandDashboardPage() {
  const navigate = useNavigate();

  const suggested = creators.slice(0, 4);

  const actions = [
    {
      title: "Proposer un grant",
      subtitle: "10% de frais de gestion seulement",
      icon: Award,
      iconBg: "bg-accent/10",
      iconColor: "text-accent",
      onClick: () => navigate("/create"),
    },
    {
      title: "Talent Spotlight",
      subtitle: "Découvre les créateurs émergents",
      icon: Sparkles,
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      onClick: () => navigate("/brand/spotlight"),
    },
    {
      title: "Dashboard Impact",
      subtitle: "Mesure ton impact RSE",
      icon: BarChart3,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      onClick: () => navigate("/brand/impact"),
    },
    {
      title: "Certification",
      subtitle: "Badge Soutien Écosystème · 299 TND/an",
      icon: BadgeCheck,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      onClick: () => navigate("/certification"),
    },
  ];
  void quickActions;

  return (
    <AppShell>
      {/* TOPBAR */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center justify-between px-5 py-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Espace Marque
            </p>
            <h1 className="font-display font-bold text-lg text-slate-900 leading-tight">
              Mon espace marque
            </h1>
          </div>
          <button
            onClick={() => navigate("/notifications")}
            aria-label="Notifications"
            className="relative w-11 h-11 rounded-full bg-surface-cream hover:bg-surface-lavender flex items-center justify-center transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-700" />
            <span
              aria-hidden
              className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-white"
            />
          </button>
        </div>
      </header>

      <div className="px-4 pt-2 pb-28 safe-bottom space-y-6">
        {/* HERO BRAND CARD */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <div className="bg-hero-gradient rounded-3xl p-5 shadow-pop relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-0 left-10 w-24 h-24 rounded-full bg-accent/30 blur-2xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                Plan Entreprise Support · 49 TND/mois
              </span>

              <div className="flex items-center gap-3 mt-4">
                <div
                  className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white font-display font-black text-lg shadow-pop"
                  aria-hidden
                >
                  OT
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-white font-bold text-2xl leading-tight truncate">
                    Orange Tunisie
                  </h2>
                  <p className="text-white/85 text-xs font-medium">
                    Partenaire Creator-First depuis 2025
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/15">
                <div>
                  <p className="font-display font-bold text-white text-xl leading-none">8</p>
                  <p className="text-[10px] text-white/80 mt-1 leading-tight">
                    Collabs sponsorisées
                  </p>
                </div>
                <div className="border-l border-white/20 pl-2">
                  <p className="font-display font-bold text-white text-xl leading-none">42</p>
                  <p className="text-[10px] text-white/80 mt-1 leading-tight">
                    Créateurs soutenus
                  </p>
                </div>
                <div className="border-l border-white/20 pl-2">
                  <p className="font-display font-bold text-white text-xl leading-none">2.4M</p>
                  <p className="text-[10px] text-white/80 mt-1 leading-tight">Impact reach</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* QUICK ACTIONS 2x2 */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          aria-label="Actions rapides"
        >
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.button
                  key={a.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1 + i * 0.05,
                    ease: easeOutExpo,
                  }}
                  onClick={a.onClick}
                  className="card p-4 text-left flex flex-col gap-3 active:scale-[0.98] transition-transform"
                  aria-label={a.title}
                >
                  <div
                    className={`w-11 h-11 rounded-2xl ${a.iconBg} flex items-center justify-center`}
                  >
                    <Icon className={`w-5 h-5 ${a.iconColor}`} strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-slate-900 text-[15px] leading-tight">
                      {a.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {a.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.section>

        {/* MES GRANTS ACTIFS */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              Mes grants actifs
            </h3>
            <button
              onClick={() => navigate("/grants")}
              className="text-sm font-semibold text-primary hover:text-primary-600"
            >
              Voir tout
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto -mx-4 px-4 snap-x snap-mandatory scrollbar-none pb-2">
            {myGrants.map((g) => {
              const isClosing = g.status === "closing-soon";
              const isClosed = g.status === "closed";
              return (
                <article
                  key={g.id}
                  className="card flex-shrink-0 w-[78%] sm:w-[60%] snap-start p-4 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                        isClosed
                          ? "bg-slate-100 text-slate-500"
                          : isClosing
                            ? "bg-accent/10 text-accent"
                            : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {isClosed
                        ? "Clôturé"
                        : isClosing
                          ? "Bientôt clos"
                          : "Ouvert"}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {g.deadline}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-slate-900 text-[15px] leading-snug line-clamp-2">
                    {g.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {g.theme}
                  </p>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-semibold">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      {g.applicants} candidatures
                    </div>
                    <Button
                      size="sm"
                      variant="soft"
                      onClick={() => navigate(`/grants/${g.id}`)}
                    >
                      Gérer
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.section>

        {/* OPP CARDS ENVOYÉES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2">
              <Send className="w-5 h-5 text-primary" />
              Opportunity Cards envoyées
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">
              {oppCardsSent.length} en cours
            </span>
          </div>

          <div className="space-y-2.5">
            {oppCardsSent.map((card, i) => {
              const creator = creators.find((c) => c.id === card.creatorId);
              if (!creator) return null;
              const cfg = statusConfig[card.status];
              const StatusIcon = cfg.icon;
              return (
                <motion.article
                  key={`${card.creatorId}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + i * 0.05,
                    ease: easeOutExpo,
                  }}
                  className="card p-3 flex items-center gap-3"
                >
                  <Avatar src={creator.avatar} size={48} verified={creator.verified} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-display font-bold text-slate-900 text-sm truncate">
                        {creator.name}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 border text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.className}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {card.project}
                    </p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      Deadline · {card.deadline}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/creator/${creator.id}`)}
                    aria-label={`Voir ${creator.name}`}
                    className="w-9 h-9 rounded-full bg-surface-cream hover:bg-surface-lavender flex items-center justify-center transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4 text-slate-700" />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        {/* CRÉATEURS SUGGÉRÉS PAR IA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Créateurs qui pourraient t'intéresser
              </h3>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-1">
                <Sparkles className="w-3 h-3" />
                Suggéré par IA
              </span>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto -mx-4 px-4 snap-x snap-mandatory scrollbar-none pb-2">
            {suggested.map((c) => (
              <article
                key={c.id}
                className="card flex-shrink-0 w-[62%] sm:w-[48%] snap-start p-4 flex flex-col"
              >
                <div className="flex items-start justify-between">
                  <Avatar src={c.avatar} size={52} ring verified={c.verified} />
                  <span className="chip-primary !py-0.5 !px-2 !text-[10px]">
                    {c.compatibility}% match
                  </span>
                </div>

                <p className="font-display font-bold text-slate-900 text-sm mt-3 truncate">
                  {c.name}
                </p>
                <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {c.city} · {c.category}
                </p>

                <div className="flex flex-wrap gap-1 mt-2">
                  {c.niches.slice(0, 2).map((n) => (
                    <span
                      key={n}
                      className="text-[10px] font-medium bg-surface-cream text-slate-600 px-2 py-0.5 rounded-full"
                    >
                      #{n}
                    </span>
                  ))}
                </div>

                <Button
                  size="sm"
                  variant="primary"
                  block
                  className="mt-4"
                  onClick={() =>
                    alert(`Opportunity Card envoyée à ${c.name.split(" ")[0]} ✉️`)
                  }
                  icon={<Send className="w-3.5 h-3.5" />}
                >
                  Envoyer Opp Card
                </Button>
              </article>
            ))}
          </div>
        </motion.section>

        {/* CARD IMPACT RSE */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
        >
          <div className="rounded-3xl bg-emerald-50 border border-emerald-100 p-5 relative overflow-hidden">
            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-emerald-200/40 blur-2xl" />
            <div className="relative">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-emerald-900 text-base leading-snug">
                    Tu soutiens l'écosystème créatif tunisien 🇹🇳
                  </h3>
                  <p className="text-xs text-emerald-800/80 mt-1">
                    Merci ! Chaque collab compte pour la scène locale.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 mt-4">
                {[
                  { value: "42", label: "créateurs" },
                  { value: `${impactStats.cities}`, label: "villes" },
                  { value: `${impactStats.projects}`, label: "projets" },
                  { value: formatReach(impactStats.reach), label: "reach" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-white/80 rounded-2xl p-2.5 text-center border border-emerald-100"
                  >
                    <p className="font-display font-bold text-emerald-700 text-base leading-none">
                      {s.value}
                    </p>
                    <p className="text-[10px] text-emerald-700/70 mt-1 leading-tight">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                block
                variant="dark"
                size="sm"
                className="mt-4 !bg-emerald-600 hover:!bg-emerald-700"
                onClick={() => navigate("/brand/impact")}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Voir le rapport complet
              </Button>
            </div>
          </div>
        </motion.section>

        {/* ABONNEMENT & FACTURATION */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={6}
        >
          <h3 className="font-display font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-slate-700" />
            Abonnement & facturation
          </h3>

          <div className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  Plan actuel
                </span>
                <p className="font-display font-bold text-slate-900 text-base mt-2">
                  Entreprise Support
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  49 TND/mois · grants illimités · analytics avancés
                </p>

                <div className="flex items-center gap-1.5 mt-3 text-[11px] text-slate-500">
                  <FileText className="w-3.5 h-3.5" />
                  Prochaine facture · 1er mai 2026
                </div>
              </div>
              <Button
                size="sm"
                variant="accent"
                onClick={() => navigate("/premium")}
              >
                Upgrade
              </Button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <p className="text-xs text-slate-500">
                Payé via <span className="font-semibold text-slate-700">D17</span>
              </p>
              <button
                onClick={() => navigate("/settings")}
                className="text-xs font-semibold text-primary hover:text-primary-600"
              >
                Gérer la facturation
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
