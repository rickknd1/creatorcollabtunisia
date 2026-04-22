import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bookmark,
  Share2,
  Clock,
  Users,
  Trophy,
  Wallet,
  Calendar,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Eye,
  ShieldCheck,
  Award,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  X,
  Send,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { grants, creators } from "../data/mockData";
import type { Grant } from "../types";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

const statusLabel: Record<Grant["status"], string> = {
  open: "Ouvert · candidatures actives",
  "closing-soon": "Clôture dans 5 jours",
  closed: "Clôturé — lauréats annoncés",
};

const RECEIVE_ITEMS = [
  {
    icon: Wallet,
    title: "Budget cash",
    desc: "Virement direct via D17 ou Flouci dès la sélection",
    tone: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: GraduationCap,
    title: "Mentorat 1:1",
    desc: "2 sessions avec un directeur créatif de la marque",
    tone: "text-primary bg-primary/10",
  },
  {
    icon: Eye,
    title: "Visibilité boostée",
    desc: "Relais sur les canaux de la marque + feature CreatorCollab",
    tone: "text-accent bg-accent/10",
  },
  {
    icon: ShieldCheck,
    title: "PI conservée",
    desc: "Tu restes 100% propriétaire de ton œuvre, toujours",
    tone: "text-violet-600 bg-violet-50",
  },
  {
    icon: Award,
    title: "Certificat officiel",
    desc: "Badge lauréat ajouté à ton profil et ton CV créatif",
    tone: "text-amber-600 bg-amber-50",
  },
];

const ELIGIBILITY = [
  "Être résident tunisien (carte d'identité ou carte de séjour)",
  "Avoir un minimum de 500 abonnés sur une plateforme active",
  "Portfolio en ligne visible (site, Instagram pro, TikTok…)",
  "Disponibilité pour le tournage entre avril et mai 2026",
  "Respect de la charte créative de la marque",
];

const TIMELINE = [
  {
    label: "Candidature",
    date: "Jusqu'au 15 mai",
    desc: "Soumets ton idée + moodboard",
    tone: "bg-primary",
  },
  {
    label: "Sélection",
    date: "20 mai",
    desc: "Annonce des lauréats par jury",
    tone: "bg-accent",
  },
  {
    label: "Production",
    date: "1-15 juin",
    desc: "Tournage + post-prod avec mentor",
    tone: "bg-amber-500",
  },
  {
    label: "Diffusion",
    date: "25 juin",
    desc: "Release sur les canaux de la marque",
    tone: "bg-emerald-500",
  },
];

const FAQ = [
  {
    q: "Je peux candidater seul·e ou en équipe ?",
    a: "Les deux ! Tu peux soumettre en solo, ou avec jusqu'à 2 autres créateurs. Dans ce cas, indique-les dans le formulaire de candidature et l'enveloppe sera répartie équitablement.",
  },
  {
    q: "Qui garde les droits sur le contenu produit ?",
    a: "Toi. Tu gardes 100% de ta propriété intellectuelle. La marque reçoit une licence d'usage non-exclusive d'un an sur ses propres canaux. Au-delà, on renégocie.",
  },
  {
    q: "Et si mon idée ne plaît pas au jury ?",
    a: "Pas de stress — on te renvoie un feedback détaillé (3 forces, 3 axes d'amélioration). Ton dossier est aussi automatiquement proposé aux grants suivants qui correspondent à ton profil.",
  },
];

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-2">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left active:bg-slate-50 transition"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-sm text-slate-900">
                {it.q}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                    {it.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function SubmitModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [idea, setIdea] = useState("");
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full md:max-w-md rounded-t-3xl md:rounded-3xl p-6 shadow-pop"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-xl text-slate-900">
              Soumettre ton idée
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Décris ton concept en quelques lignes — tu pourras détailler après.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:scale-95 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Ex : Un court-métrage qui suit une grand-mère préparant le ftour à Sidi Bou Saïd…"
          className="mt-4 w-full h-32 p-3 rounded-2xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-primary resize-none"
          aria-label="Ton idée"
        />

        <div className="mt-4 flex gap-2">
          <Button variant="ghost" size="md" onClick={onClose} block>
            Annuler
          </Button>
          <Button
            variant="accent"
            size="md"
            onClick={onSubmit}
            block
            icon={<Send className="w-4 h-4" />}
          >
            Envoyer
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GrantDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [saved, setSaved] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const grant = grants.find((g) => g.id === id) ?? grants[0];
  const laureats = creators.slice(0, 4);

  const handleSubmit = () => {
    setModalOpen(false);
    alert("Mabrouk ! Ta candidature est envoyée. On te tient au courant sous 48h.");
    nav("/home");
  };

  return (
    <AppShell hideTabBar>
      <TopBar
        transparent
        right={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSaved((s) => !s)}
              aria-label={saved ? "Retirer des favoris" : "Sauvegarder"}
              className={`w-10 h-10 rounded-full bg-white/90 backdrop-blur border border-white/40 flex items-center justify-center active:scale-95 transition ${
                saved ? "text-accent" : "text-slate-700"
              }`}
            >
              <Bookmark
                className="w-5 h-5"
                fill={saved ? "currentColor" : "none"}
              />
            </button>
            <button
              onClick={() => alert("Lien copié ! Partage-le avec un·e créateur·trice.")}
              aria-label="Partager"
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur border border-white/40 flex items-center justify-center text-slate-700 active:scale-95 transition"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        }
      />

      {/* Hero */}
      <motion.section
        {...fadeUp}
        className="relative -mt-14 pt-20 px-6 pb-8 bg-coral-gradient text-white rounded-b-3xl shadow-pop overflow-hidden"
      >
        <div
          className="absolute -right-12 -top-8 w-56 h-56 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div
          className="absolute -left-10 bottom-0 w-40 h-40 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center font-display font-bold text-lg shrink-0">
              {grant.brand
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
                Creator Grant · Sponsorisé par
              </p>
              <p className="font-semibold truncate">{grant.brand}</p>
            </div>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold tracking-wide">
            <span className="relative flex w-2 h-2" aria-hidden>
              <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
              <span className="relative rounded-full w-2 h-2 bg-white" />
            </span>
            {statusLabel[grant.status]}
          </span>

          <h1 className="mt-3 font-display font-bold text-3xl leading-tight">
            {grant.title}
          </h1>

          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            {grant.theme}
          </div>
        </div>
      </motion.section>

      {/* Stats grid */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.08 }}
        className="px-4 mt-4 grid grid-cols-2 gap-3"
      >
        <StatCard
          icon={<Wallet className="w-4 h-4" />}
          label="Budget total"
          value={grant.budget}
          tone="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          icon={<Calendar className="w-4 h-4" />}
          label="Deadline"
          value={grant.deadline}
          tone="bg-primary/10 text-primary"
        />
        <StatCard
          icon={<Users className="w-4 h-4" />}
          label="Candidats"
          value={`${grant.applicants} créateurs`}
          tone="bg-accent/10 text-accent"
        />
        <StatCard
          icon={<Trophy className="w-4 h-4" />}
          label="Lauréats"
          value="5 places"
          tone="bg-amber-50 text-amber-600"
        />
      </motion.section>

      {/* Le brief */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.12 }}
        className="mt-6 px-4"
      >
        <SectionTitle>Le brief</SectionTitle>
        <div className="mt-3 bg-white rounded-3xl p-5 border border-slate-100 shadow-card">
          <p className="text-sm text-slate-700 leading-relaxed">
            {grant.description}
          </p>
          <p className="mt-3 text-sm text-slate-700 leading-relaxed">
            On cherche des regards frais, ancrés dans la Tunisie d'aujourd'hui. Raconte
            une histoire authentique : un rituel familial, un moment de ville, une
            émotion partagée. Liberté créative totale tant que ça respecte la thématique.
          </p>
          <div className="mt-4 p-3 rounded-2xl bg-surface-lavender">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide">
              Critères d'évaluation
            </p>
            <ul className="mt-2 text-sm text-slate-700 space-y-1">
              <li>· Originalité du concept (40%)</li>
              <li>· Qualité d'exécution attendue (30%)</li>
              <li>· Cohérence avec la marque (20%)</li>
              <li>· Potentiel d'engagement (10%)</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Ce que tu reçois */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.16 }}
        className="mt-6 px-4"
      >
        <SectionTitle>Ce que tu reçois</SectionTitle>
        <div className="mt-3 space-y-2">
          {RECEIVE_ITEMS.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-card"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${it.tone}`}
                  aria-hidden
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-slate-900">
                    {it.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {it.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Éligibilité */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.2 }}
        className="mt-6 px-4"
      >
        <SectionTitle>Critères d'éligibilité</SectionTitle>
        <ul className="mt-3 bg-white rounded-3xl p-5 border border-slate-100 shadow-card space-y-3">
          {ELIGIBILITY.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"
                aria-hidden
              />
              <span className="text-sm text-slate-700 leading-relaxed">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* Timeline */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.24 }}
        className="mt-6 px-4"
      >
        <SectionTitle>Timeline</SectionTitle>
        <div className="mt-3 bg-white rounded-3xl p-5 border border-slate-100 shadow-card">
          <ol className="relative">
            <span
              className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-200"
              aria-hidden
            />
            {TIMELINE.map((step, idx) => (
              <li
                key={step.label}
                className={`relative flex gap-4 ${
                  idx < TIMELINE.length - 1 ? "pb-5" : ""
                }`}
              >
                <div
                  className={`relative z-10 w-6 h-6 rounded-full ${step.tone} ring-4 ring-white flex items-center justify-center text-white text-[10px] font-bold shrink-0`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 -mt-0.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="font-semibold text-sm text-slate-900">
                      {step.label}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Clock className="w-3 h-3" />
                      {step.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </motion.section>

      {/* Lauréats précédents */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.28 }}
        className="mt-6 px-4"
      >
        <SectionTitle>Lauréats précédents</SectionTitle>
        <div className="mt-3 bg-white rounded-3xl p-4 border border-slate-100 shadow-card">
          <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-1 px-1">
            {laureats.map((c) => (
              <button
                key={c.id}
                onClick={() => nav(`/creator/${c.id}`)}
                className="shrink-0 flex flex-col items-center gap-2 w-20 active:scale-95 transition"
              >
                <Avatar src={c.avatar} size={56} ring verified={c.verified} />
                <div className="text-center">
                  <p className="text-[11px] font-semibold text-slate-900 truncate w-full">
                    {c.name.split(" ")[0]}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate w-full">
                    {c.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.32 }}
        className="mt-6 px-4 pb-40"
      >
        <SectionTitle>Questions fréquentes</SectionTitle>
        <div className="mt-3">
          <Accordion items={FAQ} />
        </div>
      </motion.section>

      {/* Sticky action bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-30 safe-bottom">
        <div className="mx-auto max-w-xl px-4 pb-4 pt-3 bg-gradient-to-t from-white via-white/95 to-white/0">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="md"
              onClick={() =>
                alert("Ta question est envoyée à l'équipe de la marque. Réponse sous 24h.")
              }
              icon={<MessageCircle className="w-4 h-4" />}
            >
              Question
            </Button>
            <Button
              variant="accent"
              size="md"
              onClick={() => setModalOpen(true)}
              block
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Soumettre mon idée
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <SubmitModal
            onClose={() => setModalOpen(false)}
            onSubmit={handleSubmit}
          />
        )}
      </AnimatePresence>
    </AppShell>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display font-bold text-lg text-slate-900">
      {children}
    </h2>
  );
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card">
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center ${tone}`}
        aria-hidden
      >
        {icon}
      </div>
      <p className="mt-2 text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
        {label}
      </p>
      <p className="mt-1 font-display font-bold text-slate-900 text-sm leading-tight">
        {value}
      </p>
    </div>
  );
}
