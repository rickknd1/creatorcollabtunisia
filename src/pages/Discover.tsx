import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Clock,
  MapPin,
  Users,
  X,
  Sparkles,
  Check,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { categories, creators, opportunities } from "../data/mockData";
import type { Creator, CreatorCategory, Opportunity } from "../types";

type TabKey = "creators" | "opportunities" | "collections";

type Filters = {
  city: string | null;
  level: Creator["level"] | null;
  budget: string | null;
  dispo: "Maintenant" | "Cette semaine" | "Ce mois" | null;
};

const DEFAULT_FILTERS: Filters = { city: null, level: null, budget: null, dispo: null };

const CITIES = ["Tunis", "Sfax", "Sousse", "Monastir", "Bizerte"];
const LEVELS: Creator["level"][] = ["Micro", "Établi", "Pro"];
const BUDGETS = ["< 200 TND", "200-500 TND", "500-1000 TND", "1000+ TND"];

const opportunityTypeStyle: Record<Opportunity["type"], string> = {
  urgent: "bg-accent/10 text-accent",
  paid: "bg-emerald-500/10 text-emerald-600",
  collab: "bg-primary/10 text-primary",
  organic: "bg-amber-500/10 text-amber-600",
};

const opportunityTypeLabel: Record<Opportunity["type"], string> = {
  urgent: "Urgent",
  paid: "Rémunéré",
  collab: "Collab",
  organic: "Organique",
};

const collections = [
  {
    id: "col1",
    title: "Créateurs Ramadan 2026",
    count: 18,
    gradient: "from-primary via-indigo-500 to-fuchsia-500",
  },
  {
    id: "col2",
    title: "Top Gaming TN",
    count: 12,
    gradient: "from-accent via-rose-500 to-amber-500",
  },
  {
    id: "col3",
    title: "Nouveaux talents Sousse",
    count: 9,
    gradient: "from-emerald-500 via-teal-500 to-sky-500",
  },
];

const categoryLabelMap: Record<string, CreatorCategory | "all"> = {
  all: "all",
  video: "Vidéo",
  photo: "Photo",
  music: "Musique",
  design: "Design",
  writing: "Écriture",
  ai: "IA",
  motion: "Motion",
  podcast: "Podcast",
  mode: "Mode",
  gaming: "Gaming",
};

export default function DiscoverPage() {
  const nav = useNavigate();
  const [query, setQuery] = useState("");
  const [filteredCategory, setFilteredCategory] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<TabKey>("creators");
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const matchesCategory = (cat: CreatorCategory) => {
    const target = categoryLabelMap[filteredCategory];
    if (target === "all") return true;
    return cat === target;
  };

  const filteredCreators = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creators.filter((c) => {
      if (!matchesCategory(c.category)) return false;
      if (filters.city && c.city !== filters.city) return false;
      if (filters.level && c.level !== filters.level) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.niches.some((n) => n.toLowerCase().includes(q))
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, filteredCategory, filters]);

  const filteredOpps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (!matchesCategory(o.category)) return false;
      if (filters.city && o.city !== filters.city) return false;
      if (!q) return true;
      return (
        o.title.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, filteredCategory, filters]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <AppShell>
      <TopBar
        title="Découvrir"
        back={false}
        right={
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Filtres avancés"
            className="relative w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition"
          >
            <SlidersHorizontal className="w-5 h-5" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        }
      />

      <div className="px-4 pt-2 pb-28 safe-bottom space-y-5">
        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Cherche par nom, niche, ville..."
              aria-label="Rechercher des créateurs"
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/30 transition"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Effacer"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-300 transition"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
          <button
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-2xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/15 transition"
            aria-label="Recherches récentes"
          >
            <Clock className="w-3.5 h-3.5" />
            Récent
          </button>
        </motion.div>

        {/* Categories horizontal scroll */}
        <div className="-mx-4 px-4 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 pb-1 min-w-max">
            {categories.map((cat) => {
              const active = filteredCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setFilteredCategory(cat.key)}
                  className={
                    "px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 " +
                    (active
                      ? "bg-primary text-white shadow-pop"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200")
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-100">
          {([
            { key: "creators", label: "Créateurs" },
            { key: "opportunities", label: "Opportunités" },
            { key: "collections", label: "Collections" },
          ] as { key: TabKey; label: string }[]).map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={
                  "relative pb-3 pt-1 text-sm font-semibold transition-colors " +
                  (active ? "text-primary" : "text-slate-400 hover:text-slate-600")
                }
              >
                {t.label}
                {active && (
                  <motion.span
                    layoutId="tab-underline"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-primary"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Content by tab */}
        <AnimatePresence mode="wait">
          {activeTab === "creators" && (
            <motion.section
              key="creators"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {filteredCreators.length === 0 ? (
                <EmptyState
                  title="Aucun créateur trouvé"
                  subtitle="Essaye d'élargir tes filtres ou ta recherche."
                />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {filteredCreators.map((c, i) => (
                    <motion.button
                      key={c.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: i * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => nav(`/creator/${c.id}`)}
                      className="text-left bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden hover:shadow-pop transition-all active:scale-[0.98]"
                    >
                      <div className="relative h-20 bg-dotted bg-surface-lavender">
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                          <Avatar src={c.avatar} size={52} ring verified={c.verified} />
                        </div>
                      </div>
                      <div className="pt-8 px-3 pb-3 text-center">
                        <div className="font-display font-bold text-sm text-slate-900 truncate">
                          {c.name}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">{c.handle}</div>
                        <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-semibold">
                          {c.category}
                        </div>
                        <div className="mt-2 text-[11px] font-semibold text-emerald-600">
                          {c.compatibility ?? c.reliability}% match
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            nav(`/creator/${c.id}`);
                          }}
                          className="mt-2 w-full py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary-600 transition"
                        >
                          Voir
                        </button>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {activeTab === "opportunities" && (
            <motion.section
              key="opportunities"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              {filteredOpps.length === 0 ? (
                <EmptyState
                  title="Aucune opportunité"
                  subtitle="Change de catégorie ou réinitialise tes filtres."
                />
              ) : (
                filteredOpps.map((o, i) => (
                  <motion.button
                    key={o.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => nav(`/opportunities/${o.id}`)}
                    className="w-full text-left bg-white rounded-3xl shadow-card border border-slate-100 p-4 hover:shadow-pop transition-all active:scale-[0.99]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide " +
                          opportunityTypeStyle[o.type]
                        }
                      >
                        {opportunityTypeLabel[o.type]}
                      </span>
                      <span className="text-[11px] text-slate-400">{o.createdAt}</span>
                    </div>
                    <h3 className="mt-2 font-display font-bold text-[15px] text-slate-900 leading-snug">
                      {o.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">{o.description}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">
                        {o.budget}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        <MapPin className="w-3 h-3" /> {o.city}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        <Users className="w-3 h-3" /> {o.applicants} candidats
                      </span>
                    </div>
                  </motion.button>
                ))
              )}
            </motion.section>
          )}

          {activeTab === "collections" && (
            <motion.section
              key="collections"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              {collections.map((col, i) => (
                <motion.button
                  key={col.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => nav("/discover")}
                  className={
                    "relative w-full text-left rounded-3xl overflow-hidden p-5 h-40 shadow-card active:scale-[0.99] transition bg-gradient-to-br " +
                    col.gradient
                  }
                >
                  <div className="absolute inset-0 bg-dotted opacity-20" aria-hidden />
                  <div className="relative h-full flex flex-col justify-between">
                    <div className="inline-flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wide">
                      <Sparkles className="w-3 h-3" /> Collection
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-xl leading-tight">
                        {col.title}
                      </h3>
                      <p className="text-white/80 text-xs mt-1">{col.count} créateurs</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom sheet filtres */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-[2px]"
              aria-hidden
            />
            <motion.div
              key="sheet"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-xl bg-white rounded-t-[28px] shadow-pop p-5 pb-8"
              role="dialog"
              aria-label="Filtres avancés"
            >
              <div className="mx-auto w-10 h-1.5 rounded-full bg-slate-200 mb-4" />
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Filtres avancés
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Fermer"
                  className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
                <FilterGroup title="Ville">
                  <div className="flex flex-wrap gap-2">
                    {CITIES.map((c) => (
                      <Chip
                        key={c}
                        active={filters.city === c}
                        onClick={() =>
                          setFilters((f) => ({ ...f, city: f.city === c ? null : c }))
                        }
                      >
                        {c}
                      </Chip>
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Niveau">
                  <div className="flex flex-wrap gap-2">
                    {LEVELS.map((l) => (
                      <Chip
                        key={l}
                        active={filters.level === l}
                        onClick={() =>
                          setFilters((f) => ({ ...f, level: f.level === l ? null : l }))
                        }
                      >
                        {l}
                      </Chip>
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Budget">
                  <div className="flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <Chip
                        key={b}
                        active={filters.budget === b}
                        onClick={() =>
                          setFilters((f) => ({ ...f, budget: f.budget === b ? null : b }))
                        }
                      >
                        {b}
                      </Chip>
                    ))}
                  </div>
                </FilterGroup>

                <FilterGroup title="Disponibilité">
                  <div className="space-y-2">
                    {(["Maintenant", "Cette semaine", "Ce mois"] as const).map((d) => {
                      const active = filters.dispo === d;
                      return (
                        <button
                          key={d}
                          onClick={() =>
                            setFilters((f) => ({ ...f, dispo: active ? null : d }))
                          }
                          className={
                            "w-full flex items-center justify-between px-4 py-3 rounded-2xl border transition " +
                            (active
                              ? "bg-primary/5 border-primary/30 text-primary"
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50")
                          }
                        >
                          <span className="text-sm font-semibold">{d}</span>
                          <span
                            className={
                              "w-5 h-5 rounded-full border-2 flex items-center justify-center transition " +
                              (active ? "border-primary bg-primary" : "border-slate-300 bg-white")
                            }
                          >
                            {active && <Check className="w-3 h-3 text-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </FilterGroup>
              </div>

              <div className="flex items-center gap-3 pt-5 mt-2 border-t border-slate-100">
                <Button variant="ghost" block onClick={resetFilters}>
                  Réinitialiser
                </Button>
                <Button variant="primary" block onClick={() => setIsOpen(false)}>
                  Appliquer
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display font-semibold text-sm text-slate-900 mb-2">{title}</h3>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "px-4 py-2 rounded-full text-xs font-semibold transition-all " +
        (active
          ? "bg-primary text-white shadow-pop"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200")
      }
    >
      {children}
    </button>
  );
}

function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center py-12 px-6">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
        <Search className="w-6 h-6 text-slate-400" />
      </div>
      <div className="font-display font-bold text-slate-900 text-sm">{title}</div>
      <div className="text-xs text-slate-500 mt-1">{subtitle}</div>
    </div>
  );
}
