import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Check,
  Award,
  Mail,
  FileText,
  Star,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";

const INCLUDED = [
  { icon: Award, label: "Badge digital pour ton site/email" },
  { icon: Mail, label: "Kit communication (logos, textes)" },
  { icon: FileText, label: "Rapport d'impact annuel" },
  { icon: Star, label: "Featuring sur la page \"Marques engagées\"" },
  { icon: ShieldCheck, label: "Certificat encadré imprimé" },
  { icon: Calendar, label: "Accès à la soirée annuelle \"Creators Night\"" },
];

const BRANDS = [
  { name: "Orange", initials: "OR", color: "#FF7900" },
  { name: "Délice", initials: "DL", color: "#009EE0" },
  { name: "Carthage Coffee", initials: "CC", color: "#6B3410" },
  { name: "Tunisie Telecom", initials: "TT", color: "#E30613" },
  { name: "Poulina", initials: "PL", color: "#006341" },
  { name: "SAH Lilas", initials: "SL", color: "#EC008C" },
];

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

function MedalVisual() {
  return (
    <div className="relative w-full max-w-xs mx-auto aspect-square">
      <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl" aria-hidden>
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="60%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#4C1D95" />
          </radialGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <path
            id="topArc"
            d="M 60 200 A 140 140 0 0 1 340 200"
            fill="none"
          />
          <path
            id="bottomArc"
            d="M 70 230 A 130 130 0 0 0 330 230"
            fill="none"
          />
        </defs>

        {/* background circle */}
        <circle cx="200" cy="200" r="190" fill="url(#bgGrad)" />

        {/* concentric circles */}
        <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        <circle cx="200" cy="200" r="110" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

        {/* text curved */}
        <text fill="#FDE68A" fontSize="18" fontWeight="800" letterSpacing="6" className="uppercase">
          <textPath href="#topArc" startOffset="50%" textAnchor="middle">
            SOUTIEN ECOSYSTEME
          </textPath>
        </text>
        <text fill="#FDE68A" fontSize="18" fontWeight="800" letterSpacing="8" className="uppercase">
          <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
            2026
          </textPath>
        </text>

        {/* inner medal */}
        <circle cx="200" cy="200" r="85" fill="url(#goldGrad)" />
        <circle cx="200" cy="200" r="85" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <circle cx="200" cy="200" r="72" fill="none" stroke="rgba(180,83,9,0.6)" strokeWidth="1" />

        {/* star */}
        <g transform="translate(200 200)">
          <path
            d="M0 -40 L11 -12 L40 -12 L17 6 L26 34 L0 18 L-26 34 L-17 6 L-40 -12 L-11 -12 Z"
            fill="white"
            opacity="0.95"
          />
        </g>

        {/* ribbons */}
        <path d="M 130 280 L 160 380 L 200 340 L 240 380 L 270 280 Z" fill="#F75C5C" opacity="0.9" />
        <path d="M 130 280 L 270 280 L 260 300 L 140 300 Z" fill="#C026D3" opacity="0.7" />
      </svg>

      {/* floating sparkles */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 right-4"
      >
        <Sparkles className="w-6 h-6 text-amber-300" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-8 left-4"
      >
        <Sparkles className="w-4 h-4 text-white/80" />
      </motion.div>
    </div>
  );
}

export default function CertificationPage() {
  const nav = useNavigate();

  return (
    <AppShell hideTabBar>
      <TopBar title="Certification" />

      <motion.div
        variants={stagger}
        initial="initial"
        animate="animate"
        className="safe-bottom pb-12"
      >
        {/* Hero visual */}
        <motion.div
          variants={fadeUp}
          className="bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-900 px-6 py-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
          <div className="relative">
            <MedalVisual />
          </div>
        </motion.div>

        <div className="px-5 pt-6 space-y-6">
          {/* Title */}
          <motion.div variants={fadeUp} className="text-center">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-violet-100 text-violet-700 px-3 py-1 rounded-full mb-3">
              <Award className="w-3.5 h-3.5" />
              Badge officiel
            </div>
            <h1 className="font-display font-bold text-2xl text-slate-900 leading-tight">
              Badge officiel de Soutien à l'Écosystème Créatif Tunisien
            </h1>
          </motion.div>

          {/* Price */}
          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl p-5 shadow-card border border-slate-100 text-center"
          >
            <div className="font-display font-bold text-3xl text-slate-900">299 TND</div>
            <p className="text-sm text-slate-500">/ an · Renouvelable chaque année</p>
          </motion.div>

          {/* Included */}
          <motion.div variants={fadeUp}>
            <h2 className="font-display font-bold text-slate-900 text-lg mb-3">Ce que tu reçois</h2>
            <div className="space-y-2">
              {INCLUDED.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-slate-100 shadow-card"
                  >
                    <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-slate-700 font-medium flex-1">{item.label}</p>
                    <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Critères */}
          <motion.div
            variants={fadeUp}
            className="bg-gradient-to-br from-amber-50 to-surface-cream border border-amber-200 rounded-3xl p-5"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 text-sm mb-1">
                  Critères d'éligibilité
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Minimum <span className="font-bold">5 000 TND investis</span> dans des collabs/grants
                  sur 12 mois.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Marques déjà certifiées */}
          <motion.div variants={fadeUp}>
            <h2 className="font-display font-bold text-slate-900 text-lg mb-1">
              Marques déjà certifiées
            </h2>
            <p className="text-sm text-slate-500 mb-3">
              Rejoins les marques engagées pour la créativité tunisienne.
            </p>
            <div className="flex flex-wrap gap-3">
              {BRANDS.map((b) => (
                <motion.div
                  key={b.name}
                  whileHover={{ scale: 1.05 }}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-bold text-white text-sm filter grayscale group-hover:grayscale-0 transition-all duration-300 shadow-card"
                    style={{ backgroundColor: b.color }}
                    aria-label={b.name}
                  >
                    {b.initials}
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">{b.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp} className="pt-2">
            <Button
              variant="primary"
              size="lg"
              block
              iconRight={<ArrowRight className="w-5 h-5" />}
              onClick={() => {
                alert("Demande de certification envoyée ✨ L'équipe te recontacte sous 48h.");
                nav("/brand");
              }}
            >
              Demander ma certification
            </Button>
            <p className="text-center text-xs text-slate-400 mt-3">
              Validation sous 48h ouvrées · Paiement à la validation
            </p>
          </motion.div>
        </div>
      </motion.div>
    </AppShell>
  );
}
