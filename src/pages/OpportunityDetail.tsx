import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  Wallet,
  Clock,
  MapPin,
  Users,
  Bookmark,
  Send,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { opportunities, creators } from "../data/mockData";
import type { Opportunity } from "../types";

const heroGradient: Record<Opportunity["type"], string> = {
  urgent: "from-accent via-accent-600 to-rose-500",
  paid: "from-emerald-500 via-emerald-600 to-teal-600",
  organic: "from-violet-500 via-violet-600 to-fuchsia-600",
  collab: "from-primary via-primary-600 to-indigo-700",
};

const typeLabel: Record<Opportunity["type"], string> = {
  urgent: "URGENT",
  paid: "PAID",
  organic: "ORGANIC",
  collab: "COLLAB",
};

export default function OpportunityDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();

  const opp = useMemo(
    () => opportunities.find((o) => o.id === id) ?? opportunities[0],
    [id]
  );
  const creator = useMemo(
    () => creators.find((c) => c.id === opp.creatorId) ?? creators[0],
    [opp.creatorId]
  );

  const similarCreators = useMemo(
    () =>
      creators
        .filter((c) => c.id !== creator.id && c.category === opp.category)
        .slice(0, 5)
        .concat(creators.filter((c) => c.id !== creator.id).slice(0, 5))
        .slice(0, 5),
    [creator.id, opp.category]
  );

  const handleApply = () => {
    alert("Candidature envoyée ! Mabrouk 🎉 Le créateur te répondra sous peu.");
    nav(-1);
  };

  const briefParagraphs = [
    opp.description,
    "Le livrable final devra être optimisé pour les formats verticaux (9:16) et horizontaux (16:9). Un brief créatif détaillé sera partagé au kick-off, avec moodboard et références visuelles.",
    "Nous privilégions les créateurs ayant une sensibilité pour le storytelling tunisien contemporain, capables de capturer à la fois l'authenticité locale et un esthétique moderne. Disponibilité sur la période clé indispensable.",
    "Le paiement se fait via la plateforme (D17/Flouci) à la livraison validée. Possibilité de revenus partagés sur les performances si le projet cartonne. Shoufni, on avance proprement.",
  ];

  const gradient = heroGradient[opp.type];

  return (
    <AppShell hideTabBar>
      <div className="relative">
        <TopBar
          back
          transparent
          right={
            <div className="flex items-center gap-2">
              <button
                aria-label="Favori"
                className="w-10 h-10 rounded-full bg-white/90 border border-slate-200/60 flex items-center justify-center text-accent active:scale-95 transition"
              >
                <Heart className="w-5 h-5" />
              </button>
              <button
                aria-label="Partager"
                className="w-10 h-10 rounded-full bg-white/90 border border-slate-200/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          }
        />

        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={`relative mx-4 -mt-2 rounded-3xl p-6 overflow-hidden text-white shadow-pop bg-gradient-to-br ${gradient}`}
        >
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" aria-hidden />
          <div className="absolute -left-6 -bottom-8 w-36 h-36 rounded-full bg-white/10 blur-xl" aria-hidden />
          <div className="relative">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] font-bold tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {typeLabel[opp.type]}
            </span>
            <h1 className="mt-3 font-display font-bold text-2xl leading-tight">
              {opp.title}
            </h1>
            <p className="mt-2 text-white/90 text-sm leading-relaxed">
              {opp.description}
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs text-white/80">
              <span>Publiée {opp.createdAt}</span>
              <span className="w-1 h-1 rounded-full bg-white/60" aria-hidden />
              <span>{opp.category}</span>
            </div>
          </div>
        </motion.section>

        {/* Carte créateur */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-4 bg-white rounded-3xl p-4 shadow-card border border-slate-100"
        >
          <div className="flex items-center gap-3">
            <Avatar
              src={creator.avatar}
              size={52}
              alt={creator.name}
              ring
              verified={creator.verified}
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 truncate">
                {creator.name}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {creator.handle} · {creator.level}
              </p>
              <button
                onClick={() => nav(`/creator/${creator.id}`)}
                className="mt-0.5 text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
              >
                Voir le profil <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <button
              onClick={() => nav(`/chat/${creator.id}`)}
              aria-label="Envoyer un message"
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/15 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Message
            </button>
          </div>
        </motion.section>

        {/* Grid 2x2 infos */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-4 grid grid-cols-2 gap-3"
        >
          <InfoCard
            icon={<Wallet className="w-5 h-5 text-emerald-500" />}
            label="Budget"
            value={opp.budget}
          />
          <InfoCard
            icon={<Clock className="w-5 h-5 text-accent" />}
            label="Deadline"
            value={opp.deadline}
          />
          <InfoCard
            icon={<MapPin className="w-5 h-5 text-primary" />}
            label="Ville"
            value={opp.city}
          />
          <InfoCard
            icon={<Users className="w-5 h-5 text-violet-500" />}
            label="Candidats"
            value={`${opp.applicants} postulants`}
          />
        </motion.section>

        {/* Brief complet */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-5"
        >
          <h2 className="font-display font-bold text-lg text-slate-900 mb-2">
            Brief complet
          </h2>
          <div className="bg-surface-cream rounded-3xl p-4 space-y-3 border border-slate-100">
            {briefParagraphs.map((p, i) => (
              <p key={i} className="text-sm text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </motion.section>

        {/* Tags */}
        <section className="mx-4 mt-4">
          <h3 className="font-display font-bold text-sm text-slate-900 mb-2">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {opp.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-surface-lavender text-primary text-xs font-semibold"
              >
                #{t}
              </span>
            ))}
          </div>
        </section>

        {/* Créateurs similaires */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-6"
        >
          <h3 className="font-display font-bold text-sm text-slate-900 mb-3">
            Créateurs similaires intéressés
          </h3>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {similarCreators.map((c) => (
                <button
                  key={c.id}
                  onClick={() => nav(`/creator/${c.id}`)}
                  className="rounded-full ring-2 ring-white active:scale-95 transition"
                  aria-label={`Voir le profil de ${c.name}`}
                >
                  <Avatar src={c.avatar} size={40} alt={c.name} />
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500">
              +{Math.max(opp.applicants - similarCreators.length, 0)} autres ont
              vu cette opp
            </span>
          </div>
        </motion.section>

        <div className="h-36" aria-hidden />

        {/* Action bottom sticky */}
        <div className="fixed bottom-0 left-0 right-0 z-30 safe-bottom">
          <div className="mx-auto max-w-xl px-4 pb-4 pt-3 bg-white/90 backdrop-blur-xl border-t border-slate-100 md:rounded-b-3xl">
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  alert("Opp sauvegardée ! Retrouve-la dans ton profil.")
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 active:scale-95 transition"
                aria-label="Sauvegarder l'opportunité"
              >
                <Bookmark className="w-4 h-4" />
                Sauver
              </button>
              <Button
                variant="accent"
                size="lg"
                block
                onClick={handleApply}
                iconRight={<Send className="w-4 h-4" />}
              >
                Candidater maintenant
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-card border border-slate-100">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-[11px] text-slate-500 font-medium">{label}</p>
          <p className="text-sm font-bold text-slate-900 truncate">{value}</p>
        </div>
      </div>
    </div>
  );
}
