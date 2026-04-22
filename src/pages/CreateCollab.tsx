import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Loader2,
  Check,
  Users,
  Wand2,
  Calendar,
  FileCheck,
  Rocket,
  Video,
  Camera,
  Music2,
  Palette,
  Mic,
  Pencil,
  Coins,
  HeartHandshake,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { creators } from "../data/mockData";

const STEPS = [
  { n: 1, label: "Titre" },
  { n: 2, label: "Brief" },
  { n: 3, label: "Partenaires" },
  { n: 4, label: "Budget" },
  { n: 5, label: "Récap" },
];

const TYPES = [
  { id: "video", label: "Vidéo", icon: Video },
  { id: "photo", label: "Photo", icon: Camera },
  { id: "music", label: "Musique", icon: Music2 },
  { id: "design", label: "Design", icon: Palette },
  { id: "podcast", label: "Podcast", icon: Mic },
  { id: "writing", label: "Écriture", icon: Pencil },
];

const AI_BRIEF = `Série de 5 vidéos TikTok verticales (45-60s chacune) autour du thème Ramadan 2026 à Tunis.

Ton : chaleureux, lumineux, authentique — mettant en valeur les traditions modernes (iftar entre amis, balade nocturne à la Médina, shopping Aïd).

Format : 1 teaser, 3 capsules narratives, 1 épilogue. Utilisation de transitions fluides, sous-titres en arabe + français, bande son originale tunisienne.

Objectifs : atteindre 500K vues cumulées, engager la communauté 18-28 ans, générer 3K abonnés additionnels sur le compte principal. Publications échelonnées sur les 4 premières semaines du mois.`;

function ProgressBar({ step }: { step: number }) {
  const pct = ((step - 1) / (STEPS.length - 1)) * 100;
  return (
    <div className="px-5 pt-3 pb-4">
      <div className="flex items-center justify-between mb-2">
        {STEPS.map((s) => (
          <div key={s.n} className="flex flex-col items-center gap-1 flex-1">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                s.n < step
                  ? "bg-primary text-white"
                  : s.n === step
                  ? "bg-primary text-white ring-4 ring-primary/20"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {s.n < step ? <Check className="w-3.5 h-3.5" /> : s.n}
            </div>
            <span
              className={`text-[10px] font-medium ${
                s.n === step ? "text-primary" : "text-slate-400"
              } hidden sm:block`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
      <div className="relative h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function CreateCollabPage() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  // Step 1
  const [title, setTitle] = useState("");
  const [type, setType] = useState<string>("video");

  // Step 2
  const [brief, setBrief] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Step 3
  const [selected, setSelected] = useState<string[]>([]);

  // Step 4
  const [isPaid, setIsPaid] = useState(true);
  const [budget, setBudget] = useState(1500);
  const [splits, setSplits] = useState<Record<string, number>>({});
  const [deadline, setDeadline] = useState("2026-06-15");

  const selectedCreators = useMemo(
    () => creators.filter((c) => selected.includes(c.id)),
    [selected]
  );

  const goNext = () => {
    setDirection(1);
    setStep((s) => Math.min(5, s + 1));
  };
  const goBack = () => {
    if (step === 1) return;
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const abort = () => {
    if (confirm("Abandonner ce brouillon ? Les infos saisies seront perdues.")) {
      nav("/home");
    }
  };

  const toggleCreator = (id: string) => {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      // re-balance splits
      const even = next.length > 0 ? Math.floor(100 / next.length) : 0;
      const remainder = 100 - even * next.length;
      const map: Record<string, number> = {};
      next.forEach((cid, i) => {
        map[cid] = even + (i === 0 ? remainder : 0);
      });
      setSplits(map);
      return next;
    });
  };

  const suggestAI = () => {
    const top3 = [...creators]
      .sort((a, b) => (b.compatibility ?? 0) - (a.compatibility ?? 0))
      .slice(0, 3)
      .map((c) => c.id);
    setSelected(top3);
    const even = Math.floor(100 / 3);
    setSplits({
      [top3[0]]: even + (100 - even * 3),
      [top3[1]]: even,
      [top3[2]]: even,
    });
  };

  const generateBrief = () => {
    setAiLoading(true);
    setTimeout(() => {
      setBrief(AI_BRIEF);
      setAiLoading(false);
    }, 1500);
  };

  const updateSplit = (id: string, value: number) => {
    const others = selected.filter((x) => x !== id);
    if (others.length === 0) {
      setSplits({ [id]: 100 });
      return;
    }
    const clamped = Math.max(0, Math.min(100, value));
    const remaining = 100 - clamped;
    // distribute remaining proportionally to previous others values
    const prevOthersSum = others.reduce((acc, x) => acc + (splits[x] || 0), 0);
    const newMap: Record<string, number> = { [id]: clamped };
    let distributed = 0;
    others.forEach((x, i) => {
      if (i === others.length - 1) {
        newMap[x] = remaining - distributed;
      } else {
        const share =
          prevOthersSum > 0
            ? Math.round((splits[x] / prevOthersSum) * remaining)
            : Math.floor(remaining / others.length);
        newMap[x] = share;
        distributed += share;
      }
    });
    setSplits(newMap);
  };

  const canContinue = () => {
    if (step === 1) return title.trim().length > 2;
    if (step === 2) return brief.trim().length > 10;
    if (step === 3) return selected.length >= 1;
    if (step === 4) return !isPaid || (budget > 0 && !!deadline);
    return true;
  };

  const launch = () => {
    alert(
      `Mabrouk ! ✨ Ta collab "${title}" a été lancée. Les ${selected.length} partenaires vont recevoir une invitation.`
    );
    nav("/contract/collab1");
  };

  const typeLabel = TYPES.find((t) => t.id === type)?.label || type;

  return (
    <AppShell hideTabBar>
      <div className="min-h-screen bg-surface-cream flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100">
          <div className="flex items-center justify-between px-4 pt-3">
            <button
              onClick={abort}
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition active:scale-95"
              aria-label="Abandonner"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <div className="text-center">
              <p className="text-[10px] font-semibold tracking-wider uppercase text-primary">
                Smart Collaboration Builder
              </p>
              <h1 className="font-display font-bold text-sm text-slate-900">
                Étape {step} / {STEPS.length} — {STEPS[step - 1].label}
              </h1>
            </div>
            <div className="w-10 h-10" />
          </div>
          <ProgressBar step={step} />
        </div>

        {/* Body */}
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ x: direction * 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * -40, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="px-5 py-6 pb-36"
            >
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-slate-900">
                      On commence par le titre
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Un nom clair aide tes partenaires à comprendre le projet
                      en un clin d'œil.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                      Titre du projet
                    </label>
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Ex : Série TikTok Ramadan"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base font-medium text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                      autoFocus
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wider">
                      Type de contenu
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {TYPES.map((t) => {
                        const Icon = t.icon;
                        const active = type === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => setType(t.id)}
                            className={`relative p-4 rounded-2xl border-2 transition-all text-left active:scale-95 ${
                              active
                                ? "border-primary bg-primary/5"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${
                                active
                                  ? "bg-primary text-white"
                                  : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <span
                              className={`text-sm font-semibold ${
                                active ? "text-primary" : "text-slate-700"
                              }`}
                            >
                              {t.label}
                            </span>
                            {active && (
                              <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-white" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-slate-900">
                      Décris l'idée
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Quelques phrases suffisent. L'IA peut t'aider à structurer.
                    </p>
                  </div>

                  <div className="relative">
                    <textarea
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      rows={10}
                      placeholder="Ex : Je veux créer une série de vidéos courtes sur..."
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm text-slate-800 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition resize-none leading-relaxed"
                    />
                    <div className="absolute bottom-3 right-3 text-[11px] text-slate-400">
                      {brief.length} caractères
                    </div>
                  </div>

                  <button
                    onClick={generateBrief}
                    disabled={aiLoading}
                    className="w-full rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 via-white to-accent/5 px-4 py-3.5 flex items-center justify-center gap-2 text-primary font-semibold hover:border-primary/40 transition disabled:opacity-70"
                  >
                    {aiLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>L'IA rédige ton brief…</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Générer avec IA</span>
                      </>
                    )}
                  </button>

                  <div className="rounded-xl bg-surface-lavender/60 border border-primary/10 px-3 py-2.5 flex items-start gap-2">
                    <Wand2 className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Plus le brief est précis, mieux l'algorithme scorera la
                      compatibilité avec tes partenaires.
                    </p>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-slate-900">
                      Invite tes créateurs
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Sélectionne les partenaires que tu veux embarquer dans
                      l'aventure.
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-white border border-slate-100 px-4 py-3 shadow-soft">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Sélectionnés</p>
                        <p className="font-display font-bold text-base text-slate-900">
                          {selected.length} créateur{selected.length > 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={suggestAI}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/15 rounded-full px-3 py-1.5 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Suggestion IA
                    </button>
                  </div>

                  <div className="space-y-2">
                    {creators.map((c) => {
                      const isSel = selected.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          onClick={() => toggleCreator(c.id)}
                          className={`w-full text-left rounded-2xl p-3 flex items-center gap-3 transition-all active:scale-[0.99] ${
                            isSel
                              ? "bg-primary/5 border-2 border-primary"
                              : "bg-white border-2 border-slate-100 hover:border-slate-200"
                          }`}
                        >
                          <Avatar src={c.avatar} size={48} ring={isSel} verified={c.verified} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="font-semibold text-sm text-slate-900 truncate">
                                {c.name}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                              <span className="text-[11px] font-medium text-slate-500">
                                {c.niches[0]}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-slate-300" />
                              <span className="text-[11px] font-medium text-slate-500">
                                {c.city}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <div
                              className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                (c.compatibility ?? 0) >= 90
                                  ? "bg-emerald-100 text-emerald-700"
                                  : (c.compatibility ?? 0) >= 80
                                  ? "bg-primary/10 text-primary"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {c.compatibility ?? 0}%
                            </div>
                            <div
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                                isSel
                                  ? "bg-primary border-primary"
                                  : "bg-white border-slate-300"
                              }`}
                            >
                              {isSel && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-slate-900">
                      Budget & partage
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Définis le modèle économique de la collab.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setIsPaid(true)}
                      className={`p-4 rounded-2xl border-2 text-left transition ${
                        isPaid
                          ? "border-primary bg-primary/5"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <Coins
                        className={`w-5 h-5 mb-2 ${
                          isPaid ? "text-primary" : "text-slate-400"
                        }`}
                      />
                      <p
                        className={`font-bold text-sm ${
                          isPaid ? "text-primary" : "text-slate-700"
                        }`}
                      >
                        Payante
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Budget + revenue split
                      </p>
                    </button>
                    <button
                      onClick={() => setIsPaid(false)}
                      className={`p-4 rounded-2xl border-2 text-left transition ${
                        !isPaid
                          ? "border-accent bg-accent/5"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <HeartHandshake
                        className={`w-5 h-5 mb-2 ${
                          !isPaid ? "text-accent" : "text-slate-400"
                        }`}
                      />
                      <p
                        className={`font-bold text-sm ${
                          !isPaid ? "text-accent" : "text-slate-700"
                        }`}
                      >
                        Organique
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Gratuite, 0% commission
                      </p>
                    </button>
                  </div>

                  {isPaid && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                          Budget total
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            value={budget}
                            onChange={(e) => setBudget(Number(e.target.value) || 0)}
                            min={0}
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 pr-16 text-lg font-display font-bold text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                            TND
                          </span>
                        </div>
                      </div>

                      {selectedCreators.length > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                              Répartition des revenus
                            </label>
                            <span className="text-[11px] text-slate-400">
                              somme = 100%
                            </span>
                          </div>
                          <div className="space-y-3">
                            {selectedCreators.map((c) => {
                              const val = splits[c.id] ?? 0;
                              const amount = Math.round((budget * val) / 100);
                              return (
                                <div
                                  key={c.id}
                                  className="rounded-2xl bg-white border border-slate-100 p-3"
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <Avatar src={c.avatar} size={28} />
                                    <span className="text-sm font-semibold text-slate-800 flex-1 truncate">
                                      {c.name}
                                    </span>
                                    <span className="text-xs font-bold text-primary">
                                      {val}% · {amount} TND
                                    </span>
                                  </div>
                                  <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    value={val}
                                    onChange={(e) =>
                                      updateSplit(c.id, Number(e.target.value))
                                    }
                                    className="w-full accent-primary"
                                    aria-label={`Part de ${c.name}`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wider">
                          Deadline
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            value={deadline}
                            onChange={(e) => setDeadline(e.target.value)}
                            className="w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 py-3.5 text-sm font-medium text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {!isPaid && (
                    <div className="rounded-2xl bg-gradient-to-br from-accent/10 to-surface-pink border border-accent/20 p-5 text-center">
                      <HeartHandshake className="w-8 h-8 text-accent mx-auto mb-2" />
                      <p className="font-display font-bold text-slate-900 mb-1">
                        Collab organique activée
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Aucun paiement échangé, aucune commission. Idéal pour
                        bâtir une relation créative durable. 🤝
                      </p>
                    </div>
                  )}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <p className="text-accent font-display font-bold text-sm uppercase tracking-wider">
                      Mabrouk !
                    </p>
                    <h2 className="font-display font-bold text-2xl text-slate-900 mt-1">
                      Récapitulatif de ta collab
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Relis tout, puis lance ta proposition aux partenaires.
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white border border-slate-100 shadow-card overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-primary-600 px-5 py-4 text-white">
                      <p className="text-[10px] uppercase tracking-wider opacity-80">
                        Projet
                      </p>
                      <h3 className="font-display font-bold text-lg">
                        {title || "Sans titre"}
                      </h3>
                      <span className="inline-block mt-1 text-[10px] font-semibold bg-white/20 rounded-full px-2 py-0.5">
                        {typeLabel}
                      </span>
                    </div>

                    <div className="p-5 space-y-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                          Brief
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed line-clamp-4">
                          {brief || "—"}
                        </p>
                      </div>

                      <div className="h-px bg-slate-100" />

                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          Partenaires ({selected.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selectedCreators.map((c) => (
                            <div
                              key={c.id}
                              className="flex items-center gap-2 bg-slate-50 rounded-full pl-1 pr-3 py-1"
                            >
                              <Avatar src={c.avatar} size={24} />
                              <span className="text-xs font-semibold text-slate-700">
                                {c.name.split(" ")[0]}
                              </span>
                              {isPaid && (
                                <span className="text-[10px] font-bold text-primary">
                                  {splits[c.id] ?? 0}%
                                </span>
                              )}
                            </div>
                          ))}
                          {selected.length === 0 && (
                            <span className="text-xs text-slate-400">
                              Aucun partenaire sélectionné
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="h-px bg-slate-100" />

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-surface-lavender/60 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Modèle
                          </p>
                          <p className="font-display font-bold text-slate-900 text-sm mt-0.5">
                            {isPaid ? `${budget} TND` : "Organique"}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-surface-pink/60 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-slate-500">
                            Deadline
                          </p>
                          <p className="font-display font-bold text-slate-900 text-sm mt-0.5">
                            {new Date(deadline).toLocaleDateString("fr-FR", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-emerald-50 border border-emerald-100 px-4 py-3 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                      <FileCheck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-emerald-900">
                        Contrat tunisien généré automatiquement
                      </p>
                      <p className="text-[11px] text-emerald-800/80 leading-relaxed">
                        Clauses conformes au droit tunisien — signature
                        électronique incluse.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 z-20 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <Button
                variant="ghost"
                size="md"
                icon={<ChevronLeft className="w-4 h-4" />}
                onClick={goBack}
              >
                Retour
              </Button>
            )}
            {step < 5 ? (
              <Button
                variant="primary"
                size="md"
                block
                iconRight={<ChevronRight className="w-4 h-4" />}
                onClick={goNext}
                disabled={!canContinue()}
              >
                Continuer
              </Button>
            ) : (
              <Button
                variant="accent"
                size="lg"
                block
                icon={<Rocket className="w-5 h-5" />}
                onClick={launch}
              >
                Lancer la collab
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
