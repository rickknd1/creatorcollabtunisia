import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { X, Handshake, Sparkles, Camera, Award, ChevronRight, Lightbulb } from "lucide-react";
import AppShell from "../components/ui/AppShell";

type Option = {
  icon: typeof Handshake;
  title: string;
  subtitle: string;
  tag: string;
  route: string;
  iconBg: string;
  iconColor: string;
  accent: string;
};

const OPTIONS: Option[] = [
  {
    icon: Handshake,
    title: "Collab pair-à-pair",
    subtitle: "Invite un ou plusieurs créateurs sur un projet commun",
    tag: "0% commission",
    route: "/create/collab",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
    accent: "from-accent/20 to-accent/0",
  },
  {
    icon: Sparkles,
    title: "Opportunité Creator-First",
    subtitle: "Publie un besoin, l'algo le pousse aux profils compatibles",
    tag: "Matching IA",
    route: "/opportunities",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    accent: "from-primary/20 to-primary/0",
  },
  {
    icon: Camera,
    title: "Post portfolio",
    subtitle: "Ajoute un projet à ton portfolio public",
    tag: "Nouveau",
    route: "/profile",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    accent: "from-violet-200 to-violet-50/0",
  },
  {
    icon: Award,
    title: "Brief grant (entreprise)",
    subtitle: "Propose un grant à la communauté — 10% frais de gestion",
    tag: "Mode marque",
    route: "/brand",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    accent: "from-emerald-200 to-emerald-50/0",
  },
];

export default function CreateMenuPage() {
  const nav = useNavigate();

  return (
    <AppShell hideTabBar>
      <div className="relative min-h-screen bg-gradient-to-b from-surface-lavender via-white to-surface-cream overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 0%, rgba(79,70,229,0.15), transparent 45%), radial-gradient(circle at 90% 110%, rgba(247,92,92,0.18), transparent 50%)",
          }}
          aria-hidden
        />

        <div className="relative z-10 flex items-center justify-between px-5 pt-6">
          <button
            onClick={() => nav(-1)}
            className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/60 flex items-center justify-center text-slate-700 active:scale-95 transition shadow-soft"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="text-center flex-1 -ml-11">
            <h1 className="font-display font-bold text-lg text-slate-900">
              Que veux-tu créer ?
            </h1>
          </div>
        </div>

        <div className="relative z-10 px-5 pt-4 pb-8">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-sm text-slate-500 mb-6 max-w-sm mx-auto"
          >
            Shoufni, voici les 4 façons de lancer un projet créatif sur CreatorCollab.
          </motion.p>

          <div className="space-y-3">
            {OPTIONS.map((opt, idx) => {
              const Icon = opt.icon;
              return (
                <motion.button
                  key={opt.title}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.1 + idx * 0.08,
                    duration: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => nav(opt.route)}
                  className="relative w-full text-left rounded-3xl bg-white p-5 shadow-card hover:shadow-pop transition-shadow border border-slate-100 overflow-hidden group"
                >
                  <div
                    className={`absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br ${opt.accent} blur-2xl opacity-70 pointer-events-none`}
                    aria-hidden
                  />
                  <div className="relative flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl ${opt.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`w-7 h-7 ${opt.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display font-bold text-base text-slate-900">
                          {opt.title}
                        </h3>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {opt.tag}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 leading-snug">
                        {opt.subtitle}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition mt-4 shrink-0" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 rounded-2xl bg-gradient-to-r from-amber-50 to-surface-pink border border-amber-100 px-4 py-3 flex items-start gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Astuce :</span> les
              collabs organiques ont <span className="font-bold text-accent">0% de commission</span>.
              Les grants entreprise incluent 10% de frais de gestion.
            </p>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
