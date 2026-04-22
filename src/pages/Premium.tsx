import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  Sparkles,
  Zap,
  BarChart3,
  Eye,
  FileCheck,
  GraduationCap,
  Rocket,
  Headphones,
  Check,
  X,
  ChevronDown,
  Star,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import Avatar from "../components/ui/Avatar";
import { creators } from "../data/mockData";

type Plan = "monthly" | "yearly";

const FEATURES = [
  { icon: Sparkles, title: "Matching illimité", desc: "Autant de chimies créatives que tu veux" },
  { icon: Zap, title: "Score fiabilité boosté", desc: "Badge Premium + priorité" },
  { icon: BarChart3, title: "Analytics avancés", desc: "Stats détaillées par collab" },
  { icon: Eye, title: "Priorité visibilité", desc: "Ton profil remonte dans Discover" },
  { icon: FileCheck, title: "Contrats premium", desc: "Templates pro + e-signature" },
  { icon: GraduationCap, title: "Academy illimitée", desc: "Tous les cours débloqués" },
  { icon: Rocket, title: "Virements express", desc: "Paiements sous 2h" },
  { icon: Headphones, title: "Support prioritaire", desc: "Réponse < 1h en semaine" },
];

const COMPARE = [
  { label: "Matchs par mois", free: "5", premium: "Illimité" },
  { label: "Candidatures opportunités", free: "3/sem", premium: "Illimité" },
  { label: "Academy", free: "2 cours", premium: "Tous les cours" },
  { label: "Analytics", free: "Basique", premium: "Avancés" },
  { label: "Virements", free: "48h", premium: "< 2h" },
  { label: "Support", free: "Email", premium: "Prioritaire" },
];

const TESTIMONIALS = [
  {
    creator: creators[0],
    quote: "Depuis Premium j'ai doublé mes collabs en 2 mois. Le boost visibilité change tout.",
  },
  {
    creator: creators[5],
    quote: "Les virements express sous 2h sont un game-changer quand tu gères 3 projets en //.",
  },
  {
    creator: creators[3],
    quote: "Analytics avancés + Academy illimitée — le prix se rentabilise dès la 1ère collab.",
  },
];

const FAQ = [
  {
    q: "Puis-je annuler à tout moment ?",
    a: "Oui, annulation en 1 clic depuis tes paramètres. Tu gardes Premium jusqu'à la fin de la période payée.",
  },
  {
    q: "Comment fonctionne l'essai gratuit 7 jours ?",
    a: "Tu profites de toutes les fonctionnalités Premium pendant 7 jours. Rien n'est prélevé si tu annules avant la fin.",
  },
  {
    q: "Quels moyens de paiement sont acceptés ?",
    a: "D17, Flouci, carte bancaire tunisienne ou internationale. Tu choisis au moment du paiement.",
  },
  {
    q: "Le plan annuel est-il vraiment plus avantageux ?",
    a: "Oui : 79.99 TND/an au lieu de 119.88 TND (9.99 × 12). Tu économises 40 TND, soit -33%.",
  },
];

export default function PremiumPage() {
  const nav = useNavigate();
  const [plan, setPlan] = useState<Plan>("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const price = plan === "monthly" ? "9.99 TND" : "79.99 TND";
  const period = plan === "monthly" ? "/ mois" : "/ an";

  return (
    <AppShell hideTabBar>
      <TopBar title="" transparent />

      <div className="relative -mt-16 pb-32">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-hero-gradient rounded-b-3xl p-6 pt-20 pb-10 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-accent/30 blur-3xl translate-y-1/2 -translate-x-1/4" />

          <div className="relative text-center">
            <motion.div
              initial={{ scale: 0.6, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
              className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 flex items-center justify-center shadow-pop mb-4 ring-4 ring-white/20"
            >
              <Crown className="w-10 h-10 text-white drop-shadow" />
            </motion.div>
            <h1 className="font-display font-bold text-4xl mb-2">Premium</h1>
            <p className="text-white/85 text-base">Débloque ta créativité sans limite</p>
          </div>
        </motion.div>

        {/* Price card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mx-4 -mt-6 relative z-10"
        >
          <div className="bg-white rounded-3xl shadow-pop p-6 border border-slate-100 text-center">
            <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide bg-amber-50 text-amber-700 px-3 py-1 rounded-full mb-3">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              Offre de lancement
            </div>
            <div className="font-display font-bold text-4xl text-slate-900">
              {price}
              <span className="text-lg text-slate-500 font-semibold ml-1">{period}</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">7 jours gratuits · annule quand tu veux</p>
          </div>
        </motion.div>

        {/* Plan tabs */}
        <div className="px-4 mt-5">
          <div className="bg-slate-100 rounded-full p-1 flex">
            <button
              onClick={() => setPlan("monthly")}
              className={`flex-1 py-2 text-sm font-semibold rounded-full transition ${
                plan === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setPlan("yearly")}
              className={`flex-1 py-2 text-sm font-semibold rounded-full transition flex items-center justify-center gap-1.5 ${
                plan === "yearly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
              }`}
            >
              Annuel
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">
                -30%
              </span>
            </button>
          </div>
          {plan === "yearly" && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-center"
            >
              <span className="inline-block text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                Économise 40 TND / an
              </span>
            </motion.div>
          )}
        </div>

        {/* Features grid */}
        <div className="px-4 mt-8">
          <h2 className="font-display font-bold text-slate-900 text-lg mb-4">Tout ce que tu débloques</h2>
          <div className="grid grid-cols-2 gap-3">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="bg-white rounded-2xl border border-slate-100 p-4 shadow-card"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 leading-tight">{f.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Compare */}
        <div className="px-4 mt-8">
          <h2 className="font-display font-bold text-slate-900 text-lg mb-4">Free vs Premium</h2>
          <div className="bg-white rounded-3xl shadow-card overflow-hidden border border-slate-100">
            <div className="grid grid-cols-[1.3fr_0.7fr_0.7fr] text-[11px] font-bold uppercase tracking-wide bg-slate-50 text-slate-500">
              <div className="px-4 py-3">Fonction</div>
              <div className="px-2 py-3 text-center">Free</div>
              <div className="px-2 py-3 text-center text-primary">Premium</div>
            </div>
            {COMPARE.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1.3fr_0.7fr_0.7fr] text-sm ${
                  i % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                }`}
              >
                <div className="px-4 py-3 text-slate-700 font-medium">{row.label}</div>
                <div className="px-2 py-3 text-center text-slate-500">{row.free}</div>
                <div className="px-2 py-3 text-center font-semibold text-primary">{row.premium}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="px-4 mt-8">
          <h2 className="font-display font-bold text-slate-900 text-lg mb-4">Ils adorent Premium</h2>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-surface-lavender to-white rounded-3xl p-5 border border-slate-100 shadow-card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Avatar
                    src={TESTIMONIALS[testimonialIdx].creator.avatar}
                    size={44}
                    ring
                    alt={TESTIMONIALS[testimonialIdx].creator.name}
                  />
                  <div>
                    <p className="font-display font-bold text-sm text-slate-900">
                      {TESTIMONIALS[testimonialIdx].creator.name}
                    </p>
                    <p className="text-xs text-slate-500">{TESTIMONIALS[testimonialIdx].creator.handle}</p>
                  </div>
                  <div className="ml-auto flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{TESTIMONIALS[testimonialIdx].quote}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center gap-2 mt-3">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIdx(i)}
                aria-label={`Témoignage ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === testimonialIdx ? "w-6 bg-primary" : "w-1.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="px-4 mt-8">
          <h2 className="font-display font-bold text-slate-900 text-lg mb-4">Questions fréquentes</h2>
          <div className="space-y-2">
            {FAQ.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-semibold text-sm text-slate-900 pr-2">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Security line */}
        <div className="px-4 mt-6 text-center">
          <p className="text-xs text-slate-400">
            <Check className="w-3 h-3 inline -mt-0.5 mr-1 text-emerald-500" />
            Sans engagement · Paiement sécurisé · Facturation en TND
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-slate-400">
            <X className="w-3 h-3" />
            Aucune pub · Aucun tracker externe
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-xl pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-xl border-t border-slate-200 p-4 pb-6">
            <Button
              variant="accent"
              size="lg"
              block
              iconRight={<Rocket className="w-5 h-5" />}
              onClick={() => {
                alert("🎉 Bienvenue en Premium!");
                nav("/home");
              }}
            >
              Démarrer l'essai gratuit 7j
            </Button>
            <p className="text-center text-[11px] text-slate-500 mt-2">
              Puis {price} {period} · annulable en 1 clic
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
