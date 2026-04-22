import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, animate } from "framer-motion";
import {
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Users,
  Building2,
  ShieldCheck,
  Heart,
  Rocket,
  Globe,
  Target,
  Lightbulb,
  TrendingUp,
  Briefcase,
  Gem,
  Coins,
  GraduationCap,
  Calendar,
  Award,
  Handshake,
  Zap,
  Puzzle,
  CreditCard,
} from "lucide-react";
import Logo from "../components/ui/Logo";
import ScoreRing from "../components/ui/ScoreRing";
import Button from "../components/ui/Button";

const ease = [0.16, 1, 0.3, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1.2,
  className,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(mv, to, {
      duration,
      ease,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [to, duration, mv]);
  return (
    <span className={className}>
      {prefix}
      {Math.round(display).toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

// -------------------- SLIDES --------------------

function SlideTitle() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="relative w-full h-full flex flex-col items-center justify-center text-center px-6"
    >
      {/* floating decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 h-24 w-24 rounded-full bg-primary/20 blur-xl"
          animate={{ y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div variants={fadeUp} className="mb-6 relative">
        <Logo size={120} animated />
      </motion.div>
      <motion.div
        variants={fadeUp}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur border border-primary/10 text-primary text-xs font-semibold mb-4"
      >
        <Sparkles className="w-4 h-4" /> Pitch Deck 2026
      </motion.div>
      <motion.h1
        variants={fadeUp}
        className="font-display font-bold text-4xl md:text-6xl text-slate-900 leading-tight"
      >
        Creator Collab{" "}
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Tunisia
        </span>
      </motion.h1>
      <motion.p
        variants={fadeUp}
        className="mt-4 text-base md:text-xl text-slate-600 max-w-2xl"
      >
        La 1ère plateforme IA de matching créateur-à-créateur en Tunisie
      </motion.p>
      <motion.p
        variants={fadeUp}
        className="mt-6 italic text-primary-700 text-sm md:text-lg"
      >
        « Connecter les talents. Libérer la création. »
      </motion.p>
    </motion.div>
  );
}

function StatBlock({
  value,
  suffix = "",
  label,
  color = "text-primary",
}: {
  value: number;
  suffix?: string;
  label: string;
  color?: string;
}) {
  return (
    <motion.div variants={fadeUp} className="flex flex-col">
      <CountUp
        to={value}
        suffix={suffix}
        className={`font-display font-bold text-3xl md:text-4xl ${color}`}
      />
      <span className="text-xs md:text-sm text-slate-600 mt-1">{label}</span>
    </motion.div>
  );
}

function SlideProblem() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        Le Problème
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-10 text-sm md:text-base"
      >
        Une industrie créative brûlante, mais fracturée
      </motion.p>

      <div className="grid md:grid-cols-2 gap-5">
        <motion.div
          variants={fadeUp}
          className="card p-6 md:p-8 bg-white/90 backdrop-blur border border-primary/10"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="text-2xl">🇹🇳</span>
            <h3 className="font-display font-bold text-lg text-slate-900">En Tunisie</h3>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <StatBlock value={50000} suffix="+" label="créateurs actifs" color="text-primary" />
            <StatBlock value={80} suffix="%" label="< 1 000 abonnés" color="text-accent" />
            <StatBlock value={70} suffix="%" label="peinent à trouver des partenaires fiables" color="text-primary-600" />
            <StatBlock value={10} suffix="h" label="perdues en DMs / semaine" color="text-accent-600" />
          </div>
          <div className="mt-5 p-3 rounded-xl bg-accent/5 border border-accent/20 text-sm text-slate-700">
            <span className="font-semibold text-accent">60%</span> des collabs échouent par manque de structure
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="card p-6 md:p-8 bg-white/90 backdrop-blur border border-primary/10"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="text-2xl">🌍</span>
            <h3 className="font-display font-bold text-lg text-slate-900">À l'international</h3>
          </div>
          <div className="space-y-5">
            <div>
              <CountUp to={100} prefix="> " suffix=" Md$" className="font-display font-bold text-3xl md:text-4xl text-primary" />
              <p className="text-xs md:text-sm text-slate-600 mt-1">Creator economy mondiale</p>
            </div>
            <div>
              <CountUp to={75} suffix="%" className="font-display font-bold text-3xl md:text-4xl text-accent" />
              <p className="text-xs md:text-sm text-slate-600 mt-1">des créateurs se sentent isolés</p>
            </div>
            <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-sm text-slate-700">
              Les outils existants sont tous orientés <span className="font-semibold text-primary">« prestation »</span> — pas « création partagée »
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SlideCibles() {
  const creators = [
    { tier: "Micro", range: "100 – 1k abonnés", desc: "En quête de communauté", color: "from-primary/10 to-primary/5" },
    { tier: "Établis", range: "1k – 50k abonnés", desc: "Veulent grandir en synergie", color: "from-accent/10 to-accent/5" },
    { tier: "Pros", range: "50k+ abonnés", desc: "Collabs premium & mentorat", color: "from-primary/20 to-primary/5" },
  ];
  const partners = [
    { icon: Building2, label: "Entreprises locales" },
    { icon: Briefcase, label: "Agences" },
    { icon: Gem, label: "Institutions culturelles" },
    { icon: Globe, label: "Marques internationales" },
  ];

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        À qui on parle ?
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-8 text-sm md:text-base"
      >
        Deux audiences, une plateforme
      </motion.p>

      <motion.div variants={fadeUp} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-primary" />
          <h3 className="font-display font-bold text-lg text-slate-900">
            Créateurs <span className="text-slate-500 font-normal text-sm">— cœur de cible</span>
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {creators.map((c) => (
            <motion.div
              key={c.tier}
              variants={fadeUp}
              className={`card p-5 bg-gradient-to-br ${c.color} border border-primary/10`}
            >
              <div className="chip-primary mb-3">{c.tier}</div>
              <div className="font-display font-bold text-slate-900 text-lg">
                {c.range}
              </div>
              <p className="text-sm text-slate-600 mt-2">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <div className="flex items-center gap-2 mb-4">
          <Handshake className="w-5 h-5 text-accent" />
          <h3 className="font-display font-bold text-lg text-slate-900">
            Partenaires <span className="text-accent">Creator-First</span>
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {partners.map(({ icon: Icon, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="card p-4 bg-white/90 flex items-center gap-3 border border-accent/10"
            >
              <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-semibold text-slate-800">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SlideProblematique() {
  const pillars = [
    { label: "Matching artistique", icon: Sparkles },
    { label: "Structure", icon: Puzzle },
    { label: "Fiabilité", icon: ShieldCheck },
    { label: "Liberté", icon: Heart },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto px-6 text-center"
    >
      <motion.div
        variants={fadeUp}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6"
      >
        <Lightbulb className="w-4 h-4" /> Problématique
      </motion.div>
      <motion.blockquote
        variants={fadeUp}
        className="font-display font-bold text-2xl md:text-4xl leading-snug text-slate-900"
      >
        « Comment connecter intelligemment les créateurs tunisiens entre eux, sur la base de leur{" "}
        <span className="text-primary">compatibilité artistique</span>, tout en structurant leurs collaborations et en{" "}
        <span className="text-accent">préservant leur liberté créative</span> ? »
      </motion.blockquote>

      <motion.div
        variants={fadeUp}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        {pillars.map(({ label, icon: Icon }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-card border border-primary/10 text-sm font-semibold text-slate-800"
          >
            <Icon className="w-4 h-4 text-primary" />
            {label}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function SlideExistant() {
  const rows = [
    { name: "Connect Content", strength: "Marketplace TN", limit: "Orientée prestation" },
    { name: "Tuniform", strength: "Freelance local", limit: "Pas de matching IA" },
    { name: "Groupes FB", strength: "Communauté active", limit: "Chaotique, aucun outil" },
    { name: "CoCreatea", strength: "Co-création", limit: "International, pas TN" },
    { name: "Fiverr", strength: "Global, échelle", limit: "Client/prestataire only" },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        Qui est déjà là ?
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-8 text-sm md:text-base"
      >
        Étude de l'existant
      </motion.p>

      <motion.div
        variants={fadeUp}
        className="card p-0 overflow-hidden bg-white/95 border border-primary/10"
      >
        <div className="grid grid-cols-12 px-5 py-3 bg-primary/5 text-xs font-bold uppercase tracking-wider text-primary-700">
          <div className="col-span-4">Acteur</div>
          <div className="col-span-4">Force</div>
          <div className="col-span-4">Limite</div>
        </div>
        {rows.map((r, i) => (
          <motion.div
            key={r.name}
            variants={fadeUp}
            className={`grid grid-cols-12 px-5 py-3 text-sm ${
              i % 2 ? "bg-surface-cream" : "bg-white"
            } border-t border-slate-100`}
          >
            <div className="col-span-4 font-semibold text-slate-900">{r.name}</div>
            <div className="col-span-4 text-primary-700">{r.strength}</div>
            <div className="col-span-4 text-accent">{r.limit}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6 flex justify-center">
        <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 text-sm">
          <Zap className="w-4 h-4 text-accent" />
          <span className="font-semibold text-slate-800">
            Opportunité : Matching IA + outils + ancrage TN + Creator-First
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SlideSolution() {
  const creatorFeatures = [
    { icon: Sparkles, title: "Matching Chimie Créative", desc: "Score de compatibilité IA", score: true },
    { icon: ShieldCheck, title: "Score Fiabilité", desc: "Historique collaborations" },
    { icon: Puzzle, title: "Smart Collab Builder", desc: "Contrat auto généré" },
    { icon: Users, title: "Matching Complémentarité", desc: "Talents qui se complètent" },
    { icon: CreditCard, title: "Paiements locaux", desc: "D17 · Flouci · TND" },
  ];
  const brandFeatures = [
    { icon: Rocket, title: "Sponsor de Collab", desc: "Soutenir sans contrôler" },
    { icon: Award, title: "Creator Grants", desc: "Bourses créatives" },
    { icon: Gem, title: "Talent Spotlight", desc: "Révéler les pépites locales" },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        Notre Solution
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-8 text-sm md:text-base"
      >
        IA + outils pro + ancrage Tunisie
      </motion.p>

      <div className="grid md:grid-cols-2 gap-5">
        <motion.div
          variants={fadeUp}
          className="card p-5 bg-gradient-to-br from-primary/5 to-transparent border border-primary/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-primary" />
            <h3 className="font-display font-bold text-slate-900">Pour les Créateurs</h3>
          </div>
          <ul className="space-y-3">
            {creatorFeatures.map(({ icon: Icon, title, desc, score }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-primary/10"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-slate-900">{title}</div>
                  <div className="text-xs text-slate-600 truncate">{desc}</div>
                </div>
                {score && (
                  <div className="shrink-0">
                    <ScoreRing value={94} size={52} stroke={6} />
                  </div>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="card p-5 bg-gradient-to-br from-accent/5 to-transparent border border-accent/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-accent" />
            <h3 className="font-display font-bold text-slate-900">
              Pour les Entreprises <span className="text-accent">Creator-First</span>
            </h3>
          </div>
          <ul className="space-y-3">
            {brandFeatures.map(({ icon: Icon, title, desc }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 border border-accent/10"
              >
                <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-slate-900">{title}</div>
                  <div className="text-xs text-slate-600">{desc}</div>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div
            variants={fadeUp}
            className="mt-4 p-3 rounded-xl bg-accent/10 border border-accent/20 text-xs text-slate-700"
          >
            <span className="font-semibold text-accent">Creator-First</span> = soutenir la création,
            pas la commander.
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SlideValeur() {
  const cols = [
    {
      title: "Créateurs",
      icon: Users,
      color: "primary",
      points: [
        "Collabs pertinentes sans friction",
        "Contrats & paiements sécurisés",
        "Communauté & mentorat",
        "Visibilité amplifiée",
      ],
    },
    {
      title: "Entreprises",
      icon: Building2,
      color: "accent",
      points: [
        "Accès direct aux talents locaux",
        "Impact RSE mesurable",
        "Certification Creator-First",
        "ROI culturel authentique",
      ],
    },
    {
      title: "Écosystème",
      icon: Globe,
      color: "primary",
      points: [
        "Structuration de l'économie créative TN",
        "Souveraineté numérique",
        "Export culturel régional",
        "Emploi créatif dignifié",
      ],
    },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        Valeur Ajoutée
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-8 text-sm md:text-base"
      >
        Tout le monde y gagne
      </motion.p>

      <div className="grid md:grid-cols-3 gap-5 mb-8">
        {cols.map(({ title, icon: Icon, color, points }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className={`card p-6 bg-white/90 border ${
              color === "accent" ? "border-accent/20" : "border-primary/20"
            }`}
          >
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-4 ${
                color === "accent" ? "bg-accent/10" : "bg-primary/10"
              }`}
            >
              <Icon
                className={`w-6 h-6 ${color === "accent" ? "text-accent" : "text-primary"}`}
              />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-3">{title}</h3>
            <ul className="space-y-2">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <div
                    className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${
                      color === "accent" ? "bg-accent" : "bg-primary"
                    }`}
                  />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={fadeUp}
        className="text-center p-5 rounded-3xl bg-gradient-to-r from-primary/10 via-white to-accent/10 border border-primary/10"
      >
        <div className="font-display italic text-lg md:text-2xl text-slate-800">
          « Export culturel <span className="text-primary">Maghreb</span> →{" "}
          <span className="text-accent">Afrique</span> »
        </div>
      </motion.div>
    </motion.div>
  );
}

function SlideModele() {
  const streams = [
    {
      icon: Sparkles,
      title: "Freemium créateur",
      price: "9,99 TND/mois",
      desc: "Premium : matches illimités, analytics, visibilité",
      color: "primary",
    },
    {
      icon: Coins,
      title: "Commission collabs",
      price: "8%",
      desc: "vs 15-30% ailleurs · 0% sur collabs organiques",
      color: "accent",
    },
    {
      icon: Building2,
      title: "B2B Creator-First",
      price: "49 TND/mois",
      desc: "+ 10% sur grants · 299 TND/an certification",
      color: "primary",
    },
    {
      icon: TrendingUp,
      title: "Revenus additionnels",
      price: "15%",
      desc: "Marketplace · Academy · Events IRL",
      color: "accent",
    },
  ];
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-5xl mx-auto px-6"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display font-bold text-3xl md:text-5xl text-slate-900 text-center mb-2"
      >
        Comment on gagne de l'argent
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="text-center text-slate-500 mb-8 text-sm md:text-base"
      >
        Modèle multi-revenus aligné avec les créateurs
      </motion.p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {streams.map(({ icon: Icon, title, price, desc, color }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className={`card p-5 bg-white/95 border ${
              color === "accent" ? "border-accent/20" : "border-primary/20"
            }`}
          >
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center mb-3 ${
                color === "accent" ? "bg-accent/10" : "bg-primary/10"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${color === "accent" ? "text-accent" : "text-primary"}`}
              />
            </div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              {title}
            </div>
            <div
              className={`font-display font-bold text-xl md:text-2xl mt-1 ${
                color === "accent" ? "text-accent" : "text-primary"
              }`}
            >
              {price}
            </div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">{desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        variants={fadeUp}
        className="text-center p-5 rounded-3xl bg-slate-900 text-white"
      >
        <div className="font-display font-bold text-lg md:text-2xl">
          Revenus diversifiés · Modèle scalable · Impact social aligné
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-4 flex flex-wrap justify-center gap-3 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200">
          <GraduationCap className="w-3.5 h-3.5" /> Academy
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200">
          <Calendar className="w-3.5 h-3.5" /> Events IRL
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200">
          <Gem className="w-3.5 h-3.5" /> Marketplace
        </span>
      </motion.div>
    </motion.div>
  );
}

function SlideCTA({ onCTA }: { onCTA: () => void }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto px-6 text-center relative"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-1/4 h-40 w-40 rounded-full bg-primary/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
          animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />
      </div>

      <motion.div
        variants={fadeUp}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-semibold mb-6 relative"
      >
        <Sparkles className="w-4 h-4" /> Innovation Clé
      </motion.div>

      <motion.blockquote
        variants={fadeUp}
        className="font-display italic text-xl md:text-3xl leading-snug text-slate-900 relative"
      >
        « CreatorCollab Tunisia ne transforme pas les créateurs en{" "}
        <span className="text-slate-400 line-through">prestataires</span>. Nous{" "}
        <span className="text-primary">libérons leur potentiel créatif</span> en les connectant intelligemment entre eux —
        avec des outils pro, une protection juridique locale, et un modèle où les entreprises{" "}
        <span className="text-accent">soutiennent sans contrôler</span>. »
      </motion.blockquote>

      <motion.div
        variants={fadeUp}
        className="mt-8 grid grid-cols-3 gap-3 max-w-2xl mx-auto relative"
      >
        <div className="p-3 rounded-2xl bg-white/90 border border-primary/10">
          <CountUp to={50000} className="font-display font-bold text-xl md:text-2xl text-primary" />
          <div className="text-[10px] md:text-xs text-slate-600 mt-0.5">créateurs visés</div>
        </div>
        <div className="p-3 rounded-2xl bg-white/90 border border-accent/10">
          <CountUp to={8} suffix="%" className="font-display font-bold text-xl md:text-2xl text-accent" />
          <div className="text-[10px] md:text-xs text-slate-600 mt-0.5">commission</div>
        </div>
        <div className="p-3 rounded-2xl bg-white/90 border border-primary/10">
          <CountUp to={100} suffix="%" className="font-display font-bold text-xl md:text-2xl text-primary" />
          <div className="text-[10px] md:text-xs text-slate-600 mt-0.5">souveraineté</div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center gap-4 relative">
        <Button
          variant="accent"
          size="lg"
          iconRight={<ArrowRight className="w-5 h-5" />}
          onClick={onCTA}
        >
          Découvrir l'app
        </Button>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Logo size={24} />
          <span className="font-display font-semibold">Merci !</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

// -------------------- PAGE --------------------

const TOTAL_SLIDES = 9;

export default function PitchPage() {
  const navigate = useNavigate();
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const go = (next: number) => {
    const target = Math.max(0, Math.min(TOTAL_SLIDES - 1, next));
    if (target === slide) return;
    setDirection(target > slide ? 1 : -1);
    setSlide(target);
  };

  const onNext = () => go(slide + 1);
  const onPrev = () => go(slide - 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onNext();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "Escape") navigate("/home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide]);

  const renderSlide = () => {
    switch (slide) {
      case 0:
        return <SlideTitle />;
      case 1:
        return <SlideProblem />;
      case 2:
        return <SlideCibles />;
      case 3:
        return <SlideProblematique />;
      case 4:
        return <SlideExistant />;
      case 5:
        return <SlideSolution />;
      case 6:
        return <SlideValeur />;
      case 7:
        return <SlideModele />;
      case 8:
        return <SlideCTA onCTA={() => navigate("/home")} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-surface-cream flex flex-col relative overflow-hidden">
      {/* Background subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-surface-cream to-surface-pink/40 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4 border-b border-primary/5 bg-white/60 backdrop-blur">
        <div className="flex items-center gap-3">
          <Logo size={36} />
          <div className="leading-tight">
            <div className="font-display font-bold text-sm md:text-base text-slate-900">
              Creator Collab Tunisia
            </div>
            <div className="text-[10px] md:text-xs text-slate-500">Pitch Deck</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs md:text-sm font-semibold text-slate-700 tabular-nums">
            <span className="text-primary">{slide + 1}</span>
            <span className="text-slate-400"> / {TOTAL_SLIDES}</span>
          </div>
          <button
            onClick={() => navigate("/home")}
            aria-label="Quitter la présentation"
            className="h-9 w-9 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition"
          >
            <X className="w-4 h-4 text-slate-700" />
          </button>
        </div>
      </header>

      {/* Progress dots */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 py-3">
        {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
          <button
            key={i}
            aria-label={`Aller à la slide ${i + 1}`}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === slide
                ? "w-8 bg-primary"
                : i < slide
                ? "w-2 bg-primary/40"
                : "w-2 bg-slate-300"
            }`}
          />
        ))}
      </div>

      {/* Viewport */}
      <main className="relative z-10 flex-1 flex items-center justify-center overflow-hidden px-2 py-4 md:py-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) onNext();
              else if (info.offset.x > 60) onPrev();
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (dx < -60) onNext();
              else if (dx > 60) onPrev();
              touchStartX.current = null;
            }}
            className="w-full max-w-6xl mx-auto cursor-grab active:cursor-grabbing"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex items-center justify-between px-4 md:px-8 py-4 border-t border-primary/5 bg-white/60 backdrop-blur">
        <button
          onClick={onPrev}
          disabled={slide === 0}
          aria-label="Slide précédente"
          className="h-11 w-11 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
        >
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </button>
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
          <kbd className="px-2 py-1 rounded-md bg-white border border-slate-200 font-mono text-[10px]">
            ←
          </kbd>
          <kbd className="px-2 py-1 rounded-md bg-white border border-slate-200 font-mono text-[10px]">
            →
          </kbd>
          <span>pour naviguer</span>
        </div>
        <button
          onClick={onNext}
          disabled={slide === TOTAL_SLIDES - 1}
          aria-label="Slide suivante"
          className="h-11 w-11 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-600 disabled:opacity-40 disabled:pointer-events-none transition shadow-pop"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
}
