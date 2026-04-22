import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  Lock,
  Bookmark,
  Share2,
  Check,
  Star,
  Clock,
  Users,
  MessageCircle,
  Crown,
  ArrowRight,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { courseModules, creators } from "../data/mockData";

const ease = [0.16, 1, 0.3, 1] as const;

const outcomes = [
  "Cadrer un brief créatif qui fait gagner du temps",
  "Monter des hooks qui capturent les 3 premières secondes",
  "Structurer un rythme de montage adapté à TikTok/Reels",
  "Travailler la colorimétrie signature pour un rendu pro",
  "Négocier tes tarifs de montage sans perdre la face",
  "Livrer ton premier montage pro en moins de 48h",
];

const reviews = [
  {
    id: "rev1",
    name: "Amine H.",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=amine&backgroundColor=10B981",
    rating: 5,
    time: "Il y a 3 jours",
    text: "Yeee franchement ça m'a débloqué sur les hooks. J'ai doublé mes vues en 2 semaines.",
  },
  {
    id: "rev2",
    name: "Rym B.",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=rym&backgroundColor=EC4899",
    rating: 5,
    time: "Il y a 1 sem.",
    text: "Les exemples en derja + FR, le rythme, les exports… tout est nickel. Je recommande.",
  },
  {
    id: "rev3",
    name: "Yassine K.",
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=yassine&backgroundColor=F97316",
    rating: 4,
    time: "Il y a 2 sem.",
    text: "Très concret. Juste la partie colorimétrie qui aurait pu être plus poussée.",
  },
];

export default function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();

  const course =
    courseModules.find((c) => c.id === id) ?? courseModules[0];

  const instructor = useMemo(
    () => creators.find((c) => c.name === course.instructor) ?? creators[0],
    [course.instructor]
  );

  const lessons = useMemo(() => {
    const titles = [
      "Intro · pourquoi ce cours",
      "Setup & outils essentiels",
      "Trouver l'angle qui accroche",
      "Tourner des rushes propres",
      "Script de montage en 4 actes",
      "Hooks · les 3 premières secondes",
      "Rythme & cuts dynamiques",
      "Colorimétrie signature",
      "Sound design & transitions",
      "Export optimisé par plateforme",
      "Ton premier montage pro (exercice)",
      "Next steps & ressources",
    ];
    return Array.from({ length: course.lessons }, (_, i) => ({
      id: `l${i}`,
      idx: i + 1,
      title: titles[i % titles.length],
      duration: `${5 + ((i * 7) % 18)}:${((i * 13) % 60).toString().padStart(2, "0")}`,
      progress: i === 0 ? 100 : i === 1 ? 55 : 0,
      locked: i > 2,
    }));
  }, [course.lessons]);

  const unlock = () => {
    alert("Cours débloqué ✨ Mabrouk, bon apprentissage !");
    nav("/academy");
  };

  return (
    <AppShell hideTabBar>
      <div className="relative">
        <TopBar
          back
          transparent
          right={
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert("Cours sauvegardé")}
                aria-label="Sauvegarder"
                className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-white/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
              >
                <Bookmark className="w-5 h-5" />
              </button>
              <button
                onClick={() => alert("Lien copié !")}
                aria-label="Partager"
                className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-white/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          }
        />

        {/* Cover video preview */}
        <div
          className="absolute inset-x-0 top-0 h-64 bg-cover bg-center -z-10"
          style={{ backgroundImage: `url(${course.cover})` }}
          aria-hidden
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-white" />
        </div>

        <div className="h-52 flex items-center justify-center">
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
            onClick={() => alert("Aperçu bientôt disponible")}
            aria-label="Lire l'aperçu"
            className="w-20 h-20 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-pop ring-8 ring-white/20 active:scale-95 transition"
          >
            <Play className="w-9 h-9 text-primary ml-1" fill="currentColor" />
          </motion.button>
        </div>
      </div>

      {/* Content card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative -mt-8 mx-4 bg-white rounded-3xl shadow-card border border-slate-100 p-5"
      >
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold tracking-wider">
          <Sparkles className="w-3 h-3" /> {course.level.toUpperCase()}
        </span>
        <h1 className="mt-3 font-display font-bold text-2xl text-slate-900 leading-tight">
          {course.title}
        </h1>

        <div className="mt-3 flex items-center gap-3">
          <Avatar src={instructor.avatar} size={44} alt={instructor.name} verified={instructor.verified} />
          <div className="min-w-0">
            <p className="font-semibold text-sm text-slate-900 truncate">
              {course.instructor}
            </p>
            <p className="text-[12px] text-slate-500 inline-flex items-center gap-1">
              <Users className="w-3 h-3" /> 3 500 étudiants
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 flex-wrap text-[12px] text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Play className="w-3.5 h-3.5 text-primary" fill="currentColor" />
            {course.lessons} leçons
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="w-3.5 h-3.5" />
            47 avis
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
          <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            4.9
          </span>
        </div>
      </motion.section>

      {/* Ce que tu vas apprendre */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05, ease }}
        className="mt-5 mx-4"
      >
        <h2 className="font-display font-bold text-base text-slate-900">
          Ce que tu vas apprendre
        </h2>
        <div className="mt-3 bg-surface-cream rounded-3xl p-4 border border-slate-100">
          <ul className="flex flex-col gap-2.5">
            {outcomes.map((o, i) => (
              <motion.li
                key={o}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * i, ease }}
                className="flex items-start gap-2.5 text-[13px] text-slate-700"
              >
                <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                {o}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.section>

      {/* Programme du cours */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease }}
        className="mt-5 mx-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-slate-900">
            Programme du cours
          </h2>
          <span className="text-[11px] text-slate-500">
            {lessons.length} leçons · {course.duration}
          </span>
        </div>
        <div className="mt-3 bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden divide-y divide-slate-100">
          {lessons.map((l, i) => (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.03 * i, ease }}
              onClick={() =>
                l.locked
                  ? alert("Débloque le cours pour accéder à cette leçon")
                  : alert(`Leçon "${l.title}" · bientôt disponible`)
              }
              className="w-full flex items-center gap-3 p-3.5 text-left active:bg-slate-50 transition"
            >
              <span
                className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  l.locked
                    ? "bg-slate-100 text-slate-400"
                    : "bg-primary/10 text-primary"
                }`}
              >
                {l.idx.toString().padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[13px] text-slate-900 truncate">
                    {l.title}
                  </p>
                  {i === 0 && (
                    <span className="shrink-0 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                      Aperçu gratuit
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                  <Clock className="w-3 h-3" />
                  <span>{l.duration}</span>
                </div>
                {l.progress > 0 && (
                  <div className="mt-1.5 h-1 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${l.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <span
                className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                  l.locked ? "bg-slate-100 text-slate-400" : "bg-slate-900 text-white"
                }`}
              >
                {l.locked ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
                )}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Ton instructeur */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease }}
        className="mt-5 mx-4"
      >
        <h2 className="font-display font-bold text-base text-slate-900">
          Ton instructeur
        </h2>
        <div className="mt-3 bg-white rounded-3xl border border-slate-100 shadow-card p-4">
          <div className="flex items-start gap-3">
            <Avatar src={instructor.avatar} size={64} alt={instructor.name} ring verified={instructor.verified} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="font-display font-bold text-[15px] text-slate-900">
                  {instructor.name}
                </p>
                {instructor.verified && (
                  <BadgeCheck className="w-4 h-4 text-primary" />
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                {instructor.handle} · {instructor.city}
              </p>
              <p className="mt-1.5 text-[12px] text-slate-600 leading-snug">
                {instructor.bio}
              </p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-surface-cream py-2">
              <p className="text-[11px] text-slate-500">Collabs</p>
              <p className="font-display font-bold text-sm text-slate-900">
                {instructor.stats.collabs}
              </p>
            </div>
            <div className="rounded-2xl bg-surface-cream py-2">
              <p className="text-[11px] text-slate-500">Projets</p>
              <p className="font-display font-bold text-sm text-slate-900">
                {instructor.stats.projects}
              </p>
            </div>
            <div className="rounded-2xl bg-surface-cream py-2">
              <p className="text-[11px] text-slate-500">Note</p>
              <p className="font-display font-bold text-sm text-slate-900 inline-flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {instructor.stats.avgRating}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            block
            className="mt-3"
            onClick={() => nav(`/creator/${instructor.id}`)}
          >
            Voir ses autres cours
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.section>

      {/* Avis */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2, ease }}
        className="mt-5 mx-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-base text-slate-900">
            Avis (47)
          </h2>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-700">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            4.9 / 5
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2.5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i, ease }}
              className="bg-white rounded-3xl border border-slate-100 shadow-card p-4"
            >
              <div className="flex items-center gap-3">
                <Avatar src={r.avatar} size={36} alt={r.name} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[13px] text-slate-900">{r.name}</p>
                  <p className="text-[11px] text-slate-500">{r.time}</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3 h-3 ${
                        idx < r.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-[13px] text-slate-700 leading-snug">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Spacer for sticky action */}
      <div className="h-36 safe-bottom" aria-hidden />

      {/* Sticky action */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:left-auto md:right-auto md:inset-x-auto md:mx-auto md:max-w-xl md:w-full">
        <div className="mx-auto max-w-xl bg-white/95 backdrop-blur-xl border-t border-slate-100 px-4 py-3 shadow-pop safe-bottom">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display font-bold text-2xl text-slate-900 leading-none">
                {course.price === 0 ? "Gratuit" : `${course.price.toFixed(2)} TND`}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 inline-flex items-center gap-1">
                <Crown className="w-3 h-3 text-accent" />
                ou inclus dans Premium
              </p>
            </div>
            <div className="flex flex-col gap-2 items-stretch">
              <Button variant="accent" size="sm" onClick={unlock}>
                Débloquer ce cours
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => nav("/premium")}>
                <Crown className="w-3.5 h-3.5" /> Passer Premium
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
