import { useState } from "react";
import type { JSX } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import Avatar from "../components/ui/Avatar";
import ScoreRing from "../components/ui/ScoreRing";
import { creators } from "../data/mockData";

const EASE = [0.16, 1, 0.3, 1] as const;

type Slide = {
  key: string;
  badge: string;
  title: string;
  subtitle: string;
  illustration: () => JSX.Element;
};

const AvatarMosaic = () => {
  const picks = creators.slice(0, 6);
  return (
    <div className="relative w-full aspect-[4/3] rounded-3xl bg-coral-gradient p-6 overflow-hidden shadow-pop">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
      <div className="absolute -bottom-14 -left-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />

      <div className="relative h-full grid grid-cols-3 gap-3 place-items-center">
        {picks.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.08 * i, ease: EASE }}
            className={
              i === 1
                ? "translate-y-[-8px]"
                : i === 4
                ? "translate-y-[8px]"
                : ""
            }
          >
            <Avatar
              src={c.avatar}
              alt={c.name}
              size={i === 2 ? 78 : 64}
              ring
              verified={c.verified}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
        className="absolute top-4 left-4 bg-white/95 text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-card"
      >
        +50 000 créateurs
      </motion.div>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
        className="absolute bottom-4 right-4 bg-white/95 text-accent text-xs font-semibold px-3 py-1.5 rounded-full shadow-card flex items-center gap-1"
      >
        <Sparkles size={12} /> Matching IA
      </motion.div>
    </div>
  );
};

const ChimieIllustration = () => (
  <div className="relative w-full aspect-[4/3] rounded-3xl bg-surface-lavender p-6 overflow-hidden shadow-card flex items-center justify-center">
    <div className="absolute -top-16 -right-8 w-48 h-48 rounded-full bg-primary/10 blur-2xl" />
    <div className="absolute -bottom-14 -left-8 w-44 h-44 rounded-full bg-accent/10 blur-2xl" />

    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative"
    >
      <ScoreRing value={94} size={180} color="#4F46E5" />
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.9, ease: EASE }}
        className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-pop"
      >
        Chimie top
      </motion.span>
    </motion.div>

    {["Style", "Ton", "Valeurs", "Audience"].map((label, i) => {
      const positions = [
        "top-4 left-4",
        "top-8 right-6",
        "bottom-8 left-6",
        "bottom-4 right-4",
      ];
      return (
        <motion.div
          key={label}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.12, ease: EASE }}
          className={`absolute ${positions[i]} bg-white text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-card`}
        >
          {label}
        </motion.div>
      );
    })}
  </div>
);

const ContratIllustration = () => (
  <div className="relative w-full aspect-[4/3] rounded-3xl bg-surface-pink p-6 overflow-hidden shadow-card flex items-center justify-center">
    <div className="absolute -top-12 -left-10 w-48 h-48 rounded-full bg-accent/15 blur-2xl" />
    <div className="absolute -bottom-12 -right-10 w-48 h-48 rounded-full bg-primary/10 blur-2xl" />

    <motion.div
      initial={{ rotate: -4, y: 20, opacity: 0 }}
      animate={{ rotate: -4, y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative bg-white rounded-2xl shadow-pop p-5 w-56 h-64"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-[10px] font-bold text-primary uppercase tracking-wider">
          Contrat TN-2026
        </div>
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">
          CC
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-2 rounded-full bg-slate-200 w-full" />
        <div className="h-2 rounded-full bg-slate-200 w-[85%]" />
        <div className="h-2 rounded-full bg-slate-200 w-[70%]" />
        <div className="h-2 rounded-full bg-slate-200 w-[92%]" />
        <div className="h-2 rounded-full bg-slate-200 w-[60%]" />
      </div>

      <div className="mt-5 pt-3 border-t border-dashed border-slate-300">
        <div className="text-[9px] text-slate-500 mb-1">Signature</div>
        <svg viewBox="0 0 160 40" className="w-full h-10">
          <motion.path
            d="M4 28 C 18 6, 34 34, 50 18 S 84 30, 100 12 S 140 28, 156 10"
            fill="none"
            stroke="#F75C5C"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
          />
          <motion.circle
            cx="156"
            cy="10"
            r="3"
            fill="#F75C5C"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 1.6 }}
          />
        </svg>
      </div>
    </motion.div>

    <motion.div
      initial={{ rotate: 20, x: 40, y: 40, opacity: 0 }}
      animate={{ rotate: 20, x: 40, y: 40, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
      className="absolute right-10 bottom-8"
    >
      <svg width="54" height="54" viewBox="0 0 54 54" fill="none" aria-hidden>
        <path
          d="M8 46 L22 32 M22 32 C 30 16, 40 8, 48 6 C 46 14, 38 24, 22 32 Z"
          fill="#4F46E5"
          stroke="#4F46E5"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="46" r="2" fill="#F75C5C" />
      </svg>
    </motion.div>

    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
      className="absolute top-4 right-4 bg-white text-primary text-[11px] font-bold px-3 py-1.5 rounded-full shadow-card"
    >
      D17 · Flouci
    </motion.div>
  </div>
);

const slides: Slide[] = [
  {
    key: "talents",
    badge: "01 — Talents",
    title: "Trouve ton binôme créatif",
    subtitle:
      "Plus de 50 000 créateurs tunisiens à portée de swipe — vidéastes, photographes, monteurs, illustrateurs.",
    illustration: AvatarMosaic,
  },
  {
    key: "chimie",
    badge: "02 — IA",
    title: "Matching basé sur la chimie créative",
    subtitle:
      "Notre IA analyse ton style, ton ton, tes valeurs et ton audience pour des matchs qui claquent.",
    illustration: ChimieIllustration,
  },
  {
    key: "contrat",
    badge: "03 — Cadre légal",
    title: "Contrats conformes au droit tunisien",
    subtitle:
      "Signature électronique · paiements D17 & Flouci · commissions inférieures à 10 %. Clean, clair, safe.",
    illustration: ContratIllustration,
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const isLast = index === slides.length - 1;
  const isFirst = index === 0;
  const slide = slides[index];

  const goNext = () => {
    if (isLast) {
      navigate("/login");
      return;
    }
    setDirection(1);
    setIndex((i) => i + 1);
  };

  const goPrev = () => {
    if (isFirst) return;
    setDirection(-1);
    setIndex((i) => i - 1);
  };

  const skip = () => navigate("/login");

  const handleDragEnd = (
    _: unknown,
    info: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const swipe = info.offset.x;
    const power = Math.abs(swipe) + Math.abs(info.velocity.x) * 40;
    if (swipe < -80 && power > 120) {
      goNext();
    } else if (swipe > 80 && power > 120 && !isFirst) {
      goPrev();
    }
  };

  const Illustration = slide.illustration;

  return (
    <div className="relative min-h-screen bg-surface-cream overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col px-6 py-6">
        <div className="flex items-center justify-between">
          <div
            role="tablist"
            aria-label="Progression onboarding"
            className="flex items-center gap-2"
          >
            {slides.map((s, i) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={i === index}
                aria-label={`Étape ${i + 1}`}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
          {!isLast ? (
            <button
              onClick={skip}
              className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition px-3 py-1.5 rounded-full"
            >
              Passer
            </button>
          ) : (
            <span className="text-sm font-semibold text-primary px-3 py-1.5">
              Prêt !
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-center overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={slide.key}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.45, ease: EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="flex flex-col gap-8 py-6 cursor-grab active:cursor-grabbing"
            >
              <Illustration />

              <div className="text-center px-2">
                <div className="inline-block text-[11px] font-bold tracking-[0.18em] text-accent uppercase mb-3">
                  {slide.badge}
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-slate-900">
                  {slide.title}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-sm mx-auto">
                  {slide.subtitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-3 pt-4 safe-bottom">
          {!isFirst && (
            <button
              onClick={goPrev}
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-full px-5 py-3.5 text-sm text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition active:scale-[0.97]"
              aria-label="Slide précédent"
            >
              <ArrowLeft size={16} />
              Retour
            </button>
          )}
          <button
            onClick={goNext}
            className={`flex-1 inline-flex items-center justify-center gap-2 font-display font-bold rounded-full py-4 text-base text-white shadow-pop transition-all duration-300 active:scale-[0.98] ${
              isLast
                ? "bg-accent hover:bg-accent-600"
                : "bg-primary hover:bg-primary-600"
            }`}
          >
            {isLast ? "Yeee on y va !" : "Suivant"}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
