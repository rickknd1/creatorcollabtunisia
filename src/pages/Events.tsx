import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Sparkles, Plus, Clock } from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import Avatar from "../components/ui/Avatar";
import { events, creators } from "../data/mockData";
import type { Event as EventItem } from "../types";

type TabKey = "all" | "Speed-Collab" | "Creator Camp" | "Workshop" | "Meetup";
type TimeTab = "upcoming" | "past";

const TABS: { key: TabKey; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "Speed-Collab", label: "Speed-Collab" },
  { key: "Creator Camp", label: "Creator Camp" },
  { key: "Workshop", label: "Workshops" },
  { key: "Meetup", label: "Meetups" },
];

const TYPE_STYLE: Record<EventItem["type"], string> = {
  "Speed-Collab": "bg-accent text-white",
  "Creator Camp": "bg-primary text-white",
  Workshop: "bg-amber-500 text-white",
  Meetup: "bg-emerald-500 text-white",
};

// Mock "past" events derived from existing mocks
const pastEvents: EventItem[] = events.slice(0, 2).map((e) => ({
  ...e,
  id: e.id + "-past",
  title: e.title.replace(/#\d+/, "#3") + " (édition précédente)",
  date: "12 mars 2026",
  going: e.capacity,
}));

function EventCard({ event, past = false, index = 0 }: { event: EventItem; past?: boolean; index?: number }) {
  const remaining = Math.max(event.capacity - event.going, 0);
  const pct = Math.min(100, Math.round((event.going / event.capacity) * 100));
  const goers = creators.slice(0, 5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl shadow-card overflow-hidden border border-slate-100"
    >
      <div className="relative h-36 overflow-hidden">
        <img src={event.cover} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent" />
        <span
          className={`absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full ${TYPE_STYLE[event.type]}`}
        >
          {event.type}
        </span>
        {past && (
          <span className="absolute top-3 right-3 text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded-full bg-slate-900/70 text-white">
            Passé
          </span>
        )}
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-display font-bold text-slate-900 text-lg leading-tight">{event.title}</h3>

        <div className="flex items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{event.date}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="w-4 h-4 text-accent" />
          <span>
            {event.city} · {event.venue}
          </span>
        </div>

        {!past && (
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-slate-700">
                {event.going}/{event.capacity} participants
              </span>
              <span className="text-slate-500">{remaining} places restantes</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 + index * 0.05 }}
                className="h-full bg-gradient-to-r from-primary to-accent"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {goers.map((c) => (
                <div key={c.id} className="ring-2 ring-white rounded-full">
                  <Avatar src={c.avatar} size={28} alt={c.name} />
                </div>
              ))}
            </div>
            <span className="ml-2 text-xs text-slate-500">
              <Users className="w-3 h-3 inline mr-1 -mt-0.5" />
              {event.going} inscrits
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div>
            <p className="text-[11px] text-slate-400 uppercase tracking-wide">Prix</p>
            <p className="font-display font-bold text-slate-900 text-lg">
              {event.price === 0 ? "Gratuit" : `${event.price} TND`}
            </p>
          </div>
          {past ? (
            <Button variant="ghost" size="sm" onClick={() => alert("Revoir le récap de l'édition 🎬")}>
              Voir le récap
            </Button>
          ) : (
            <Button
              variant="accent"
              size="sm"
              onClick={() => alert(`Réservation pour ${event.title} confirmée 🎉`)}
            >
              Réserver
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function EventsPage() {
  const [tab, setTab] = useState<TabKey>("all");
  const [timeTab, setTimeTab] = useState<TimeTab>("upcoming");

  const filtered = useMemo(() => {
    if (tab === "all") return events;
    return events.filter((e) => e.type === tab);
  }, [tab]);

  return (
    <AppShell>
      <TopBar
        title="Events IRL"
        back={false}
        right={
          <button
            onClick={() => alert("Calendar synced")}
            aria-label="Synchroniser calendrier"
            className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center active:scale-95 transition"
          >
            <Calendar className="w-5 h-5" />
          </button>
        }
      />

      <div className="safe-bottom">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-coral-gradient rounded-3xl m-4 p-5 text-white shadow-pop relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/20 backdrop-blur px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Events de la communauté
            </div>
            <h2 className="font-display font-bold text-2xl leading-tight mb-2">
              Retrouve les créateurs en vrai
            </h2>
            <p className="text-sm text-white/90 mb-3">
              Speed-Collab, camps créatifs, workshops — shoufni man yji ✨
            </p>
            <div className="inline-flex items-center gap-2 text-xs bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
              <Users className="w-3.5 h-3.5" />
              <span className="font-semibold">247 participants ce mois</span>
            </div>
          </div>
        </motion.div>

        {/* Upcoming / Past */}
        <div className="px-4 mb-3">
          <div className="inline-flex bg-slate-100 rounded-full p-1">
            {(["upcoming", "past"] as TimeTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTimeTab(t)}
                className={`px-4 py-1.5 text-sm font-semibold rounded-full transition ${
                  timeTab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
              >
                {t === "upcoming" ? "À venir" : "Événements passés"}
              </button>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        {timeTab === "upcoming" && (
          <div className="px-4 mb-4 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 min-w-max">
              {TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-full transition whitespace-nowrap ${
                    tab === t.key
                      ? "bg-primary text-white shadow-pop"
                      : "bg-white text-slate-600 border border-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Liste */}
        <div className="px-4 space-y-4">
          {timeTab === "upcoming"
            ? filtered.map((e, i) => <EventCard key={e.id} event={e} index={i} />)
            : pastEvents.map((e, i) => <EventCard key={e.id} event={e} past index={i} />)}

          {timeTab === "upcoming" && filtered.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Rien dans cette catégorie pour l'instant.</p>
            </div>
          )}
        </div>

        {/* Organise ton event */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mx-4 mt-6 mb-4 rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 p-5 text-center"
        >
          <div className="w-12 h-12 mx-auto rounded-2xl bg-primary/15 flex items-center justify-center mb-3">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-display font-bold text-slate-900 mb-1">Organise ton propre event</h3>
          <p className="text-sm text-slate-600 mb-4">
            Speed-Collab, workshop ou meetup — on t'aide à remplir la salle.
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => alert("Proposition d'event envoyée à l'équipe 👌")}
          >
            Proposer un event
          </Button>
        </motion.div>
      </div>
    </AppShell>
  );
}
