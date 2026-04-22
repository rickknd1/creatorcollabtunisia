import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bookmark,
  Play,
  Clock,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Crown,
  Star,
  Rocket,
  Users,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { courseModules, creators } from "../data/mockData";
import type { CourseModule } from "../types";

type Level = "Tout" | "Débutant" | "Intermédiaire" | "Avancé";
const LEVELS: Level[] = ["Tout", "Débutant", "Intermédiaire", "Avancé"];

const levelChip: Record<CourseModule["level"], string> = {
  Débutant: "bg-emerald-500 text-white",
  Intermédiaire: "bg-primary text-white",
  Avancé: "bg-accent text-white",
};

const ease = [0.16, 1, 0.3, 1] as const;

const paths = [
  {
    id: "path1",
    title: "Deviens créateur TikTok pro",
    tagline: "Du zéro au premier viral",
    modules: 5,
    duration: "12h",
    progress: 40,
    gradient: "from-primary via-violet-500 to-fuchsia-500",
    icon: Rocket,
  },
  {
    id: "path2",
    title: "Monte ton studio freelance",
    tagline: "Branding, tarifs, contrats",
    modules: 4,
    duration: "9h",
    progress: 15,
    gradient: "from-accent via-rose-500 to-orange-400",
    icon: Sparkles,
  },
  {
    id: "path3",
    title: "Podcast de A à Z",
    tagline: "Enregistre, monte, publie",
    modules: 3,
    duration: "7h",
    progress: 0,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    icon: GraduationCap,
  },
];

export default function AcademyPage() {
  const nav = useNavigate();
  const [level, setLevel] = useState<Level>("Tout");

  const continueList = useMemo(
    () => courseModules.filter((c) => (c.progress ?? 0) > 0),
    []
  );

  const filtered = useMemo(() => {
    if (level === "Tout") return courseModules;
    return courseModules.filter((c) => c.level === level);
  }, [level]);

  const instructorOf = (name: string) =>
    creators.find((c) => c.name === name) ?? creators[0];

  const featuredInstructors = useMemo(() => {
    const seen = new Set<string>();
    const list: { name: string; courses: number; avatar: string }[] = [];
    for (const c of courseModules) {
      if (seen.has(c.instructor)) continue;
      seen.add(c.instructor);
      const count = courseModules.filter((m) => m.instructor === c.instructor).length;
      list.push({
        name: c.instructor,
        courses: count,
        avatar: instructorOf(c.instructor).avatar,
      });
    }
    return list.slice(0, 6);
  }, []);

  return (
    <AppShell>
      <TopBar
        back={false}
        title="Academy"
        right={
          <button
            aria-label="Mes favoris"
            onClick={() => alert("Bientôt : tes cours sauvegardés")}
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition"
          >
            <Bookmark className="w-5 h-5" />
          </button>
        }
      />

      {/* Hero card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative m-4 rounded-3xl p-5 overflow-hidden bg-gradient-to-br from-violet-500 via-primary to-primary-600 text-white shadow-pop"
      >
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" aria-hidden />
        <div className="absolute -left-6 -bottom-8 w-32 h-32 rounded-full bg-white/10 blur-xl" aria-hidden />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            CREATOR ACADEMY
          </span>
          <h2 className="mt-3 font-display font-bold text-2xl leading-tight">
            Apprends des meilleurs créateurs tunisiens
          </h2>
          <p className="mt-1.5 text-white/80 text-[13px]">
            Modules courts, 100% en français, avec des instructeurs qui pratiquent vraiment.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["24+ modules", "6 instructeurs", "100% FR"].map((b) => (
              <span
                key={b}
                className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-semibold"
              >
                {b}
              </span>
            ))}
          </div>
          <button
            onClick={() => nav("/premium")}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white text-primary text-sm font-bold shadow-pop active:scale-[0.98] transition"
          >
            <Crown className="w-4 h-4 text-accent" />
            Passer Premium · 19.99 TND/mois
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.section>

      {/* Continue à apprendre */}
      {continueList.length > 0 && (
        <section className="mt-2">
          <div className="flex items-center justify-between px-4">
            <h3 className="font-display font-bold text-base text-slate-900">
              Continue à apprendre
            </h3>
            <span className="text-xs text-slate-500">
              {continueList.length} en cours
            </span>
          </div>
          <div className="mt-2 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2">
            {continueList.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease }}
                onClick={() => nav(`/academy/${c.id}`)}
                className="shrink-0 w-64 bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden text-left active:scale-[0.99] transition"
              >
                <div
                  className="h-24 w-full bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${c.cover})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-primary text-[10px] font-bold">
                    En cours
                  </span>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm text-slate-900 line-clamp-1">
                    {c.title}
                  </p>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${c.progress ?? 0}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {c.progress}% complété
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                      Reprendre <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* Tabs filtres */}
      <div className="mt-2 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          {LEVELS.map((l) => {
            const active = level === l;
            return (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {l}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid modules */}
      <section className="mt-3 px-4 grid grid-cols-2 gap-3">
        {filtered.map((c, i) => {
          const instr = instructorOf(c.instructor);
          return (
            <motion.article
              key={c.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05, ease }}
              onClick={() => nav(`/academy/${c.id}`)}
              className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden active:scale-[0.98] transition cursor-pointer flex flex-col"
            >
              <div
                className="relative h-32 bg-cover bg-center"
                style={{ backgroundImage: `url(${c.cover})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span
                  className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${levelChip[c.level]}`}
                >
                  {c.level}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-pop">
                    <Play className="w-5 h-5 text-primary ml-0.5" fill="currentColor" />
                  </span>
                </div>
              </div>
              <div className="p-3 flex flex-col flex-1">
                <h4 className="font-display font-bold text-[13px] text-slate-900 leading-snug line-clamp-2 min-h-[34px]">
                  {c.title}
                </h4>
                <div className="mt-2 flex items-center gap-1.5 min-w-0">
                  <Avatar src={instr.avatar} size={20} alt={c.instructor} />
                  <span className="text-[11px] text-slate-600 truncate">
                    {c.instructor.split(" ")[0]}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span>{c.lessons} leçons</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
                  <span className="inline-flex items-center gap-0.5">
                    <Clock className="w-3 h-3" />
                    {c.duration}
                  </span>
                </div>
                <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                  {c.price >= 19.99 ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                      <Crown className="w-3 h-3 text-accent" />
                      Inclus Premium
                    </span>
                  ) : (
                    <span className="text-[12px] font-bold text-slate-900">
                      {c.price === 0 ? "Gratuit" : `${c.price.toFixed(2)} TND`}
                    </span>
                  )}
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Parcours recommandés */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-slate-900">
            Parcours recommandés
          </h3>
          <span className="text-xs text-primary font-semibold">Tout voir</span>
        </div>
        <div className="mt-3 flex flex-col gap-3">
          {paths.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.button
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06, ease }}
                onClick={() => alert(`Parcours "${p.title}" · bientôt disponible`)}
                className={`relative overflow-hidden rounded-3xl p-4 text-left text-white bg-gradient-to-br ${p.gradient} shadow-pop active:scale-[0.99] transition`}
              >
                <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 blur-xl" aria-hidden />
                <div className="relative flex items-start gap-3">
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold tracking-wider">
                      PARCOURS
                    </span>
                    <h4 className="mt-1 font-display font-bold text-[15px] leading-snug">
                      {p.title}
                    </h4>
                    <p className="text-white/80 text-[12px]">{p.tagline}</p>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-white/85">
                      <span>{p.modules} modules</span>
                      <span>·</span>
                      <span>{p.duration}</span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full bg-white"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-white/85">
                      {p.progress > 0 ? `${p.progress}% complété` : "Pas encore commencé"}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Instructeurs */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-4">
          <h3 className="font-display font-bold text-base text-slate-900">
            Instructeurs à la Une
          </h3>
          <span className="text-xs text-slate-500 inline-flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> top noté
          </span>
        </div>
        <div className="mt-3 flex gap-4 overflow-x-auto no-scrollbar px-4 pb-2">
          {featuredInstructors.map((ins, i) => (
            <motion.button
              key={ins.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05, ease }}
              onClick={() => {
                const c = creators.find((cr) => cr.name === ins.name);
                if (c) nav(`/creator/${c.id}`);
              }}
              className="shrink-0 flex flex-col items-center gap-1.5 w-20 active:scale-95 transition"
            >
              <Avatar src={ins.avatar} size={60} alt={ins.name} ring />
              <span className="text-[11px] font-semibold text-slate-900 text-center leading-tight line-clamp-2">
                {ins.name.split(" ")[0]}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[10px] text-slate-500">
                <Users className="w-2.5 h-2.5" />
                {ins.courses} cours
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* CTA instructeur */}
      <section className="mt-4 px-4 pb-10 safe-bottom">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-surface-lavender p-5"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-soft">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-display font-bold text-[15px] text-slate-900">
                Tu veux enseigner ?
              </h4>
              <p className="text-[12px] text-slate-600">
                Partage ton savoir et monétise tes skills.
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            block
            className="mt-3"
            onClick={() => alert("Deviens instructeur · candidature bientôt ouverte")}
          >
            Deviens instructeur
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </section>
    </AppShell>
  );
}
