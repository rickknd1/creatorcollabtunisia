import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useRole } from "../utils/role";
import {
  Bell,
  Search,
  Plus,
  Sparkles,
  ArrowRight,
  MapPin,
  Clock,
  Flame,
  TrendingUp,
  Wallet,
  Star,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import {
  currentUser,
  creators,
  opportunities,
  notifications,
} from "../data/mockData";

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

export default function HomePage() {
  const navigate = useNavigate();
  const [role] = useRole();
  useEffect(() => {
    if (role === "brand") navigate("/brand", { replace: true });
  }, [role, navigate]);
  const unreadCount = notifications.filter((n) => !n.read).length;
  const heroCreator = creators[0];
  const hotOpps = opportunities.slice(0, 2);
  const suggested = creators.slice(1, 5);
  const firstName = currentUser.name.split(" ")[0];

  return (
    <AppShell>
      {/* HEADER STICKY */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center justify-between px-5 py-3">
          <button
            onClick={() => navigate("/profile")}
            className="flex items-center gap-3 active:scale-95 transition-transform"
            aria-label="Voir mon profil"
          >
            <Avatar src={currentUser.avatar} size={42} ring />
            <div className="text-left">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                Salut 👋
              </p>
              <p className="font-display font-bold text-slate-900 text-base leading-tight">
                {firstName}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/notifications")}
              aria-label={`Notifications (${unreadCount} non lues)`}
              className="relative w-11 h-11 rounded-full bg-surface-cream hover:bg-surface-lavender flex items-center justify-center transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-700" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => navigate("/discover")}
              aria-label="Rechercher"
              className="w-11 h-11 rounded-full bg-surface-cream hover:bg-surface-lavender flex items-center justify-center transition-colors"
            >
              <Search className="w-5 h-5 text-slate-700" />
            </button>
          </div>
        </div>
      </header>

      <div className="px-5 pt-4 space-y-6 safe-bottom pb-28">
        {/* STORIES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          aria-label="Stories des créateurs"
        >
          <div className="flex gap-4 overflow-x-auto -mx-5 px-5 pb-2 snap-x snap-mandatory scrollbar-none">
            <button
              onClick={() => navigate("/create")}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 snap-start active:scale-95 transition-transform"
              aria-label="Créer une activité"
            >
              <div className="p-[2.5px] rounded-full bg-gradient-to-br from-primary to-accent">
                <div
                  className="rounded-full bg-white flex items-center justify-center"
                  style={{ width: 60, height: 60 }}
                >
                  <div className="w-full h-full rounded-full bg-surface-lavender flex items-center justify-center">
                    <Plus className="w-6 h-6 text-primary" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-600 w-[68px] text-center truncate">
                Ton activité
              </span>
            </button>

            {creators.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/creator/${c.id}`)}
                className="flex flex-col items-center gap-1.5 flex-shrink-0 snap-start active:scale-95 transition-transform"
                aria-label={`Voir le profil de ${c.name}`}
              >
                <div className="p-[2.5px] rounded-full bg-gradient-to-br from-primary via-fuchsia-500 to-accent">
                  <img
                    src={c.avatar}
                    alt={c.name}
                    width={60}
                    height={60}
                    className="rounded-full bg-white ring-2 ring-white object-cover"
                    style={{ width: 60, height: 60 }}
                    loading="lazy"
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-700 w-[68px] text-center truncate">
                  {c.name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* HERO MATCH DU JOUR */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <button
            onClick={() => navigate(`/match/${heroCreator.id}`)}
            className="w-full text-left bg-hero-gradient rounded-3xl p-5 shadow-pop relative overflow-hidden active:scale-[0.99] transition-transform"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-0 left-10 w-24 h-24 rounded-full bg-accent/30 blur-2xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                IA Chimie Créative
              </div>

              <p className="mt-4 text-white/85 text-sm font-medium">Match du jour</p>
              <h2 className="font-display text-white font-bold text-2xl leading-tight mt-1">
                {heroCreator.name}
                <span className="block text-white/95 text-base font-semibold mt-0.5">
                  {heroCreator.compatibility}% de compatibilité
                </span>
              </h2>

              <div className="flex items-center gap-3 mt-4">
                <Avatar src={heroCreator.avatar} size={52} ring verified={heroCreator.verified} />
                <div className="flex flex-wrap gap-1.5">
                  {heroCreator.niches.slice(0, 3).map((n) => (
                    <span
                      key={n}
                      className="text-[11px] font-medium text-white bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <span className="inline-flex items-center gap-2 bg-white text-primary font-semibold text-sm px-5 py-2.5 rounded-full shadow-soft">
                  Découvrir le match
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </button>
        </motion.section>

        {/* OPPORTUNITÉS CHAUDES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2">
              <Flame className="w-5 h-5 text-accent" />
              Opportunités chaudes
            </h3>
            <button
              onClick={() => navigate("/opportunities")}
              className="text-sm font-semibold text-primary hover:text-primary-600"
            >
              Tout voir
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto -mx-5 px-5 snap-x snap-mandatory scrollbar-none pb-2">
            {hotOpps.map((opp) => {
              const creator = creators.find((c) => c.id === opp.creatorId);
              const isUrgent = opp.type === "urgent";
              return (
                <article
                  key={opp.id}
                  className="card flex-shrink-0 w-[85%] sm:w-[70%] snap-start p-4 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    {isUrgent ? (
                      <span className="inline-flex items-center gap-1 bg-accent text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                        <Flame className="w-3 h-3" />
                        Urgent
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                        {opp.type === "paid"
                          ? "Payé"
                          : opp.type === "collab"
                            ? "Collab"
                            : "Organique"}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {opp.createdAt}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-slate-900 text-[15px] leading-snug line-clamp-2">
                    {opp.title}
                  </h4>

                  <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <Wallet className="w-3.5 h-3.5" />
                      {opp.budget}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {opp.city}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {opp.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-medium bg-surface-cream text-slate-600 px-2 py-0.5 rounded-full"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      {creator && (
                        <Avatar src={creator.avatar} size={28} />
                      )}
                      <span className="text-[11px] text-slate-500">
                        {opp.applicants} candidats
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => navigate(`/opportunities/${opp.id}`)}
                    >
                      Postuler
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.section>

        {/* CRÉATEURS RECOMMANDÉS */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Matches suggérés pour toi
            </h3>
            <button
              onClick={() => navigate("/discover")}
              className="text-sm font-semibold text-primary hover:text-primary-600"
            >
              Explorer
            </button>
          </div>

          <div className="space-y-2.5">
            {suggested.map((c, i) => (
              <motion.article
                key={c.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.25 + i * 0.06,
                  ease: easeOutExpo,
                }}
                className="card p-3 flex items-center gap-3"
              >
                <Avatar src={c.avatar} size={52} ring verified={c.verified} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-display font-bold text-slate-900 text-sm truncate">
                      {c.name}
                    </p>
                    <span className="chip-primary !py-0.5 !px-2 !text-[10px]">
                      {c.compatibility}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {c.handle} · {c.city}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {c.niches.slice(0, 2).map((n) => (
                      <span
                        key={n}
                        className="text-[10px] font-medium text-slate-500"
                      >
                        #{n}
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() => navigate(`/creator/${c.id}`)}
                >
                  Voir
                </Button>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* CTA PREMIUM */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <button
            onClick={() => navigate("/premium")}
            className="w-full text-left bg-coral-gradient rounded-3xl p-5 shadow-pop relative overflow-hidden active:scale-[0.99] transition-transform"
          >
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/15 blur-2xl" />
            <div className="relative flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-white/80 font-bold">
                  Passe Premium
                </p>
                <h3 className="font-display text-white font-bold text-lg leading-tight mt-0.5">
                  Débloque le matching illimité
                </h3>
                <p className="text-white/90 text-xs mt-1">
                  9.99 TND/mois · annule quand tu veux
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3 bg-white text-accent font-semibold text-sm px-4 py-2 rounded-full">
                  Essayer 7 jours gratuit
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>
        </motion.section>

        {/* STATS RAPIDES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
          aria-label="Statistiques rapides"
        >
          <div className="grid grid-cols-3 gap-2.5">
            <div className="card p-3 flex flex-col items-start">
              <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
              <p className="font-display font-bold text-slate-900 text-xl leading-none">
                3
              </p>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                Collabs actives
              </p>
            </div>

            <div className="card p-3 flex flex-col items-start">
              <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center mb-2">
                <Wallet className="w-4 h-4 text-accent" />
              </div>
              <p className="font-display font-bold text-slate-900 text-xl leading-none">
                1 250
              </p>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                TND ce mois
              </p>
            </div>

            <div className="card p-3 flex flex-col items-start">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center mb-2">
                <Star className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="font-display font-bold text-slate-900 text-xl leading-none">
                92
              </p>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">
                Score fiabilité
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
