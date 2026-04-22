import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MoreHorizontal,
  Calendar,
  Plus,
  FileText,
  FileImage,
  FileArchive,
  FileCode2,
  Download,
  MessageCircle,
  ShieldCheck,
  Clock,
  CheckCircle2,
  CircleDashed,
  Eye,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { projectTasks, creators } from "../data/mockData";
import type { ProjectTask } from "../types";

type TabKey = "board" | "timeline" | "files" | "team" | "contract";

const TABS: { key: TabKey; label: string }[] = [
  { key: "board", label: "Board" },
  { key: "timeline", label: "Timeline" },
  { key: "files", label: "Fichiers" },
  { key: "team", label: "Équipe" },
  { key: "contract", label: "Contrat" },
];

const COLUMNS: { key: ProjectTask["status"]; label: string; accent: string }[] = [
  { key: "todo", label: "À faire", accent: "bg-slate-400" },
  { key: "in-progress", label: "En cours", accent: "bg-primary" },
  { key: "review", label: "En revue", accent: "bg-amber-500" },
  { key: "done", label: "Fait", accent: "bg-emerald-500" },
];

// Team = the 4 creators collaborating on this project
const TEAM_MEMBERS = [
  { creator: creators[0], role: "Cheffe de projet", permission: "Admin" },
  { creator: creators[1], role: "Monteur principal", permission: "Éditeur" },
  { creator: creators[2], role: "Photographe", permission: "Éditeur" },
  { creator: creators[4], role: "Voix off", permission: "Contributeur" },
];

const FILES = [
  { name: "brief_ramadan.pdf", size: "1.2 Mo", author: "Nour", date: "15 avr.", type: "pdf" },
  { name: "storyboard_v2.pdf", size: "4.8 Mo", author: "Yasmine", date: "18 avr.", type: "pdf" },
  { name: "logo_campagne.svg", size: "24 Ko", author: "Karim", date: "19 avr.", type: "svg" },
  { name: "raw_montage.zip", size: "1.4 Go", author: "Mehdi", date: "20 avr.", type: "zip" },
  { name: "photos_reperage.zip", size: "312 Mo", author: "Sarra", date: "21 avr.", type: "zip" },
  { name: "voix_off_ep1.mp3", size: "8.6 Mo", author: "Lina", date: "22 avr.", type: "audio" },
];

function findCreatorByFirstName(name?: string) {
  if (!name) return null;
  const first = name.split(" ")[0].toLowerCase();
  return creators.find((c) => c.name.toLowerCase().startsWith(first)) ?? null;
}

function priorityChip(p: ProjectTask["priority"]) {
  switch (p) {
    case "high":
      return { label: "Haute", className: "bg-accent/10 text-accent" };
    case "medium":
      return { label: "Moyenne", className: "bg-amber-100 text-amber-700" };
    case "low":
      return { label: "Basse", className: "bg-slate-100 text-slate-600" };
  }
}

function statusDotColor(s: ProjectTask["status"]) {
  switch (s) {
    case "done":
      return "bg-emerald-500";
    case "in-progress":
      return "bg-primary";
    case "review":
      return "bg-amber-500";
    case "todo":
      return "bg-slate-400";
  }
}

function statusLabel(s: ProjectTask["status"]) {
  switch (s) {
    case "done":
      return "Terminée";
    case "in-progress":
      return "En cours";
    case "review":
      return "En revue";
    case "todo":
      return "À faire";
  }
}

function fileIcon(type: string) {
  switch (type) {
    case "svg":
      return <FileCode2 className="w-6 h-6 text-primary" />;
    case "zip":
      return <FileArchive className="w-6 h-6 text-amber-600" />;
    case "audio":
      return <FileImage className="w-6 h-6 text-pink-500" />;
    default:
      return <FileText className="w-6 h-6 text-accent" />;
  }
}

function TaskCard({ task }: { task: ProjectTask }) {
  const creator = findCreatorByFirstName(task.assignee);
  const chip = priorityChip(task.priority);
  return (
    <button
      onClick={() =>
        alert(
          `Tâche : ${task.title}\nStatut : ${statusLabel(task.status)}\nAssigné : ${task.assignee ?? "—"}\nÉchéance : ${task.due ?? "—"}\nPriorité : ${chip.label}`
        )
      }
      className="w-full text-left bg-white rounded-2xl p-3 shadow-soft border border-slate-100 hover:shadow-card hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="font-display font-semibold text-sm text-slate-900 leading-snug">
          {task.title}
        </p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className={clsx("text-[11px] font-semibold px-2 py-0.5 rounded-full", chip.className)}>
          {chip.label}
        </span>
        {task.due && (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <Calendar className="w-3 h-3" />
            {task.due}
          </span>
        )}
      </div>
      {creator && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
          <Avatar src={creator.avatar} size={24} alt={creator.name} />
          <span className="text-xs text-slate-600 truncate">{task.assignee}</span>
        </div>
      )}
    </button>
  );
}

function BoardView() {
  const grouped = useMemo(() => {
    return COLUMNS.map((col) => ({
      ...col,
      tasks: projectTasks.filter((t) => t.status === col.key),
    }));
  }, []);

  return (
    <div className="px-4 pb-6">
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 md:grid md:grid-cols-4 md:gap-3 md:overflow-visible md:snap-none">
        {grouped.map((col) => (
          <div
            key={col.key}
            className="min-w-[78%] sm:min-w-[60%] md:min-w-0 snap-start bg-slate-50 rounded-2xl p-3 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={clsx("w-2 h-2 rounded-full", col.accent)} />
                <h3 className="font-display font-bold text-sm text-slate-900">{col.label}</h3>
                <span className="text-[11px] font-semibold text-slate-500 bg-white rounded-full px-2 py-0.5">
                  {col.tasks.length}
                </span>
              </div>
              <button
                onClick={() => alert("Nouvelle tâche à ajouter")}
                aria-label="Ajouter une tâche"
                className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary/40 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {col.tasks.length === 0 ? (
                <div className="text-xs text-slate-400 bg-white rounded-xl p-4 text-center border border-dashed border-slate-200">
                  Aucune tâche
                </div>
              ) : (
                col.tasks.map((t) => <TaskCard key={t.id} task={t} />)
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineView() {
  const ordered = useMemo(() => {
    const priority: Record<ProjectTask["status"], number> = {
      done: 0,
      "in-progress": 1,
      review: 2,
      todo: 3,
    };
    return [...projectTasks].sort((a, b) => priority[a.status] - priority[b.status]);
  }, []);

  return (
    <div className="px-4 pb-6">
      <div className="relative pl-4">
        <div className="absolute left-[10px] top-2 bottom-2 w-0.5 bg-slate-200" aria-hidden />
        <ol className="flex flex-col gap-4">
          {ordered.map((t, i) => {
            const creator = findCreatorByFirstName(t.assignee);
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="relative flex items-start gap-3"
              >
                <span
                  className={clsx(
                    "relative z-10 w-5 h-5 rounded-full border-4 border-white shadow flex-shrink-0 mt-1",
                    statusDotColor(t.status)
                  )}
                  aria-hidden
                />
                <div className="flex-1 bg-white rounded-2xl p-3 shadow-soft border border-slate-100">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-display font-semibold text-sm text-slate-900">
                      {t.title}
                    </p>
                    <span className="text-[11px] text-slate-500 whitespace-nowrap inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {t.due}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 rounded-full px-2 py-0.5">
                      {statusLabel(t.status)}
                    </span>
                    {creator && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
                        <Avatar src={creator.avatar} size={18} alt={creator.name} />
                        {t.assignee}
                      </span>
                    )}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function FilesView() {
  return (
    <div className="px-4 pb-6 grid grid-cols-2 gap-3">
      {FILES.map((f, i) => (
        <motion.button
          key={f.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          onClick={() => alert(`Téléchargement simulé : ${f.name}`)}
          className="text-left bg-white rounded-2xl p-3 shadow-soft border border-slate-100 hover:shadow-card transition"
        >
          <div className="w-11 h-11 rounded-xl bg-surface-lavender flex items-center justify-center mb-2">
            {fileIcon(f.type)}
          </div>
          <p className="font-semibold text-sm text-slate-900 truncate">{f.name}</p>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[11px] text-slate-500">{f.size}</span>
            <span className="text-[11px] text-slate-400">{f.date}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-500">
            <span>par {f.author}</span>
            <Download className="w-3 h-3 ml-auto text-primary" />
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function TeamView() {
  const nav = useNavigate();
  return (
    <div className="px-4 pb-6 flex flex-col gap-2">
      {TEAM_MEMBERS.map((m, i) => (
        <motion.div
          key={m.creator.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          className="bg-white rounded-2xl p-3 shadow-soft border border-slate-100 flex items-center gap-3"
        >
          <Avatar src={m.creator.avatar} size={44} ring verified={m.creator.verified} alt={m.creator.name} />
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-sm text-slate-900 truncate">
              {m.creator.name}
            </p>
            <p className="text-xs text-slate-500 truncate">{m.role}</p>
            <span
              className={clsx(
                "inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full",
                m.permission === "Admin"
                  ? "bg-primary/10 text-primary"
                  : m.permission === "Éditeur"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
              )}
            >
              {m.permission}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={<MessageCircle className="w-4 h-4" />}
            onClick={() => nav(`/chat/${m.creator.id}`)}
          >
            Écrire
          </Button>
        </motion.div>
      ))}
    </div>
  );
}

function ContractView() {
  const nav = useNavigate();
  return (
    <div className="px-4 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-5 shadow-card border border-slate-100"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-display font-bold text-slate-900">Contrat signé</p>
            <p className="text-xs text-slate-500">Contrat #p1 · 4 parties · 1 250 TND</p>
          </div>
        </div>
        <div className="bg-surface-cream rounded-2xl p-4 text-sm text-slate-700 leading-relaxed max-h-40 overflow-hidden relative">
          <p className="font-semibold mb-1">Série TikTok Ramadan 2026</p>
          <p className="text-xs text-slate-600">
            Les parties soussignées s'accordent sur la production d'une série de 5 vidéos
            TikTok célébrant l'esprit du Ramadan en Tunisie. Livraison prévue le 25 mai 2026.
            Revenus partagés selon grille annexée…
          </p>
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-surface-cream to-transparent" />
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            Signé par 4/4
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <Clock className="w-3 h-3" />
            Le 14 avril 2026
          </span>
        </div>
        <Button
          variant="primary"
          block
          className="mt-4"
          icon={<Eye className="w-4 h-4" />}
          onClick={() => nav("/contract/p1")}
        >
          Voir le contrat
        </Button>
      </motion.div>
    </div>
  );
}

export default function ProjectBoardPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("board");
  const progress = 45;

  return (
    <AppShell hideTabBar>
      <TopBar
        title="Série TikTok Ramadan"
        back
        right={
          <button
            aria-label="Plus d'options"
            onClick={() => alert("Options projet : archiver, dupliquer, exporter…")}
            className="w-10 h-10 rounded-full bg-white/80 border border-slate-200/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
        }
      />

      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl m-4 p-4 shadow-card border border-slate-100"
      >
        <div className="flex items-center gap-2 flex-wrap mb-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
            <CircleDashed className="w-3 h-3" />
            En cours · 45%
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-surface-lavender text-primary px-2 py-1 rounded-full">
            <Sparkles className="w-3 h-3" />
            Grant Orange
          </span>
        </div>
        <h2 className="font-display font-extrabold text-xl text-slate-900 leading-tight">
          Série TikTok Ramadan 2026
        </h2>
        <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          Livraison 25 mai 2026
        </p>

        {/* Progress bar */}
        <div className="mt-3">
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            />
          </div>
        </div>

        {/* Team avatars + quick chips */}
        <div className="flex items-center justify-between gap-3 mt-4">
          <div className="flex -space-x-2">
            {TEAM_MEMBERS.map((m) => (
              <div key={m.creator.id} className="ring-2 ring-white rounded-full">
                <Avatar src={m.creator.avatar} size={32} alt={m.creator.name} />
              </div>
            ))}
            <button
              onClick={() => alert("Inviter un membre à rejoindre le projet")}
              aria-label="Inviter"
              className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <span className="text-[11px] font-semibold bg-surface-pink text-accent px-2 py-1 rounded-full">
              1 250 TND
            </span>
            <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
              3 livrables
            </span>
          </div>
        </div>
      </motion.div>

      {/* Pill tabs */}
      <div className="px-4">
        <div className="bg-slate-100 rounded-full p-1 flex gap-1 overflow-x-auto no-scrollbar">
          {TABS.map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={clsx(
                  "relative flex-1 min-w-fit text-xs font-semibold px-3 py-2 rounded-full transition",
                  active ? "text-white" : "text-slate-600 hover:text-slate-900"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 bg-slate-900 rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-4 safe-bottom">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === "board" && <BoardView />}
            {activeTab === "timeline" && <TimelineView />}
            {activeTab === "files" && <FilesView />}
            {activeTab === "team" && <TeamView />}
            {activeTab === "contract" && <ContractView />}
          </motion.div>
        </AnimatePresence>
      </div>
    </AppShell>
  );
}
