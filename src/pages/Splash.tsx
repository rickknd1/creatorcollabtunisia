import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Logo from "../components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

type Bubble = {
  size: number;
  top: string;
  left: string;
  duration: number;
  delay: number;
  opacity: number;
};

const bubbles: Bubble[] = [
  { size: 220, top: "-6%", left: "-14%", duration: 7, delay: 0, opacity: 0.18 },
  { size: 160, top: "18%", left: "72%", duration: 9, delay: 0.4, opacity: 0.14 },
  { size: 110, top: "62%", left: "-8%", duration: 6, delay: 0.9, opacity: 0.16 },
  { size: 180, top: "78%", left: "62%", duration: 8, delay: 0.2, opacity: 0.12 },
];

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const id = window.setTimeout(() => navigate("/onboarding"), 2500);
    return () => window.clearTimeout(id);
  }, [navigate]);

  return (
    <div className="relative min-h-screen bg-hero-gradient overflow-hidden text-white">
      {/* Bulles décoratives */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {bubbles.map((b, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: b.size,
              height: b.size,
              top: b.top,
              left: b.left,
              opacity: b.opacity,
              filter: "blur(1px)",
            }}
            animate={{
              scale: [1, 1.15, 1],
              opacity: [b.opacity, b.opacity * 1.4, b.opacity],
            }}
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-dotted opacity-[0.08]" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col items-center justify-between px-8 py-14 safe-bottom">
        <div className="h-4" />

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-8 drop-shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
          >
            <Logo size={120} light animated />
          </motion.div>

          <motion.h1
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            className="font-display font-bold text-4xl sm:text-5xl leading-tight tracking-tight"
          >
            CreatorCollab
            <span className="block text-white/90">Tunisia</span>
          </motion.h1>

          <motion.p
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
            className="mt-5 text-base sm:text-lg text-white/80 max-w-xs"
          >
            Connecter les talents. Libérer la création.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 flex items-center gap-2 text-white/70 text-xs font-medium"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            Chargement de l'écosystème créatif...
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9, ease: EASE }}
          className="w-full flex flex-col items-center gap-4"
        >
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full max-w-xs rounded-full bg-white text-primary font-display font-bold text-base py-4 shadow-pop hover:shadow-card transition-all duration-300 active:scale-[0.97]"
          >
            Commencer
          </button>
          <p className="text-white/60 text-xs tracking-wide">
            v1.0 · 🇹🇳 Made in Tunisia
          </p>
        </motion.div>
      </div>
    </div>
  );
}
