import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Search,
  Star,
  Flame,
  Sparkles,
  TrendingUp,
  Package,
  ArrowRight,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import { resources } from "../data/mockData";
import type { Resource } from "../types";

type Filter = "all" | Resource["category"];

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Tous" },
  { key: "Preset", label: "Preset" },
  { key: "LUT", label: "LUT" },
  { key: "Template", label: "Template" },
  { key: "Son", label: "Son" },
  { key: "Pack", label: "Pack" },
];

const CATEGORY_STYLES: Record<Resource["category"], string> = {
  Preset: "bg-primary/90 text-white",
  LUT: "bg-accent/90 text-white",
  Template: "bg-amber-500/90 text-white",
  Son: "bg-fuchsia-500/90 text-white",
  Pack: "bg-emerald-500/90 text-white",
};

const EASE = [0.16, 1, 0.3, 1] as const;

export default function MarketplacePage() {
  const [cart, setCart] = useState<string[]>(["r1", "r3"]);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const matchCat = filter === "all" || r.category === filter;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [filter, query]);

  const trending = useMemo(
    () => [...resources].sort((a, b) => b.sales - a.sales).slice(0, 4),
    []
  );

  const topSellers = useMemo(() => {
    const map = new Map<string, { name: string; avatar: string; sales: number }>();
    resources.forEach((r) => {
      const prev = map.get(r.author);
      if (prev) {
        prev.sales += r.sales;
      } else {
        map.set(r.author, { name: r.author, avatar: r.authorAvatar, sales: r.sales });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.sales - a.sales).slice(0, 5);
  }, []);

  const addToCart = (id: string) => {
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]));
    alert("Ajouté au panier");
  };

  const formatSales = (n: number) =>
    n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;

  return (
    <AppShell>
      <TopBar
        back={false}
        title="Marketplace"
        right={
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                alert(
                  cart.length > 0
                    ? `Ton panier contient ${cart.length} article${cart.length > 1 ? "s" : ""}.`
                    : "Ton panier est vide."
                )
              }
              aria-label={`Panier (${cart.length})`}
              className="relative w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {cart.length}
                </span>
              )}
            </button>
            <button
              onClick={() =>
                (document.getElementById("market-search") as HTMLInputElement | null)?.focus()
              }
              aria-label="Rechercher"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        }
      />

      {/* Hero banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative mt-2 mx-4 rounded-3xl p-5 overflow-hidden text-white shadow-pop"
        style={{
          background:
            "linear-gradient(135deg, #4F46E5 0%, #6366F1 45%, #F75C5C 100%)",
        }}
      >
        <div
          className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/15 blur-2xl"
          aria-hidden
        />
        <div
          className="absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-white/10 blur-xl"
          aria-hidden
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> CRÉATEURS TN
          </span>
          <h2 className="mt-3 font-display font-bold text-2xl leading-tight">
            Ressources créatives par des créateurs tunisiens
          </h2>
          <p className="mt-2 text-white/85 text-sm">
            Presets, LUTs, templates, sons et packs — pensés par ceux qui les utilisent.
          </p>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-semibold">
              15% commission · payé aux créateurs
            </span>
          </div>
          <div className="mt-4">
            <button
              onClick={() => alert("Deviens vendeur bientôt")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-primary text-sm font-bold shadow-soft active:scale-95 transition"
            >
              Vendre tes créas <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Search bar */}
      <div className="mt-4 px-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="market-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cherche un preset, LUT, template..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition"
            aria-label="Rechercher une ressource"
          />
        </div>
      </div>

      {/* Filtres chips */}
      <div className="mt-4 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-pop"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tendances cette semaine */}
      <section className="mt-6">
        <div className="px-4 flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-slate-900 inline-flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            Tendances cette semaine
          </h3>
          <span className="text-xs text-slate-400 font-medium">Top ventes</span>
        </div>
        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-2">
          {trending.map((r, i) => (
            <motion.button
              key={r.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
              whileHover={{ scale: 1.02 }}
              onClick={() => alert("Ouvre preview")}
              className="group relative shrink-0 w-64 rounded-3xl overflow-hidden bg-slate-900 shadow-card text-left active:scale-[0.98] transition"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src={r.cover}
                  alt={r.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                  aria-hidden
                />
                {i === 0 && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-bold uppercase tracking-wide shadow-soft">
                    <Flame className="w-3 h-3" /> #1 TikTok
                  </span>
                )}
                <span
                  className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm ${CATEGORY_STYLES[r.category]}`}
                >
                  {r.category}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="font-display font-bold text-base leading-tight line-clamp-2">
                    {r.title}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-white/85">
                    <img
                      src={r.authorAvatar}
                      alt={r.author}
                      className="w-5 h-5 rounded-full ring-2 ring-white/30"
                    />
                    <span className="truncate">{r.author}</span>
                    <span className="w-1 h-1 rounded-full bg-white/40" aria-hidden />
                    <span className="inline-flex items-center gap-0.5">
                      <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                      {r.rating}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/40" aria-hidden />
                    <span>{formatSales(r.sales)} ventes</span>
                  </div>
                </div>
              </div>
              <div className="p-3 flex items-center justify-between bg-white">
                <span className="font-display font-bold text-slate-900 text-lg">
                  {r.price} <span className="text-xs text-slate-500">TND</span>
                </span>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(r.id);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-bold shadow-soft hover:bg-accent-600 transition cursor-pointer"
                  role="button"
                >
                  Acheter
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Tous les produits */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-slate-900">
            Tous les produits
          </h3>
          <span className="text-xs text-slate-400 font-medium">
            {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-4 text-center py-12 rounded-2xl bg-surface-cream text-slate-500 text-sm border border-slate-100">
            Aucune ressource trouvée. Essaie un autre filtre.
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
                className="flex flex-col"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  onClick={() => alert("Ouvre preview")}
                  className="group relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-900 shadow-card active:scale-[0.98] transition"
                >
                  <img
                    src={r.cover}
                    alt={r.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm ${CATEGORY_STYLES[r.category]}`}
                  >
                    {r.category}
                  </span>
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2.5 text-left"
                    aria-hidden={false}
                  >
                    <p className="text-white font-display font-bold text-xs leading-tight line-clamp-2">
                      {r.title}
                    </p>
                    <p className="text-white/90 text-[11px] font-semibold mt-0.5">
                      {r.price} TND
                    </p>
                  </div>
                </motion.button>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-600">
                  <img
                    src={r.authorAvatar}
                    alt={r.author}
                    className="w-5 h-5 rounded-full ring-1 ring-slate-200 shrink-0"
                  />
                  <span className="truncate font-medium">{r.author}</span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-slate-700">{r.rating}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" aria-hidden />
                  <span>{formatSales(r.sales)} ventes</span>
                </div>
                <button
                  onClick={() => addToCart(r.id)}
                  className="mt-2 w-full inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-accent text-white text-xs font-bold shadow-soft hover:bg-accent-600 active:scale-[0.97] transition"
                >
                  Acheter {r.price} TND
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Top vendeurs */}
      <section className="mt-8 px-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-slate-900 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Top vendeurs
          </h3>
          <button
            onClick={() => alert("Classement complet bientôt")}
            className="text-xs text-primary font-semibold"
          >
            Voir tout
          </button>
        </div>
        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
          {topSellers.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05, ease: EASE }}
              className="shrink-0 w-28 bg-white rounded-2xl p-3 border border-slate-100 shadow-soft text-center"
            >
              <div className="relative w-14 h-14 mx-auto">
                <img
                  src={s.avatar}
                  alt={s.name}
                  className="w-14 h-14 rounded-full ring-2 ring-white shadow-soft bg-surface-lavender"
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {i + 1}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-900 truncate">
                {s.name.split(" ")[0]}
              </p>
              <p className="text-[11px] text-slate-500">{formatSales(s.sales)} ventes</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mes achats */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
        className="mt-6 mx-4 mb-8 rounded-3xl p-5 bg-gradient-to-br from-slate-900 to-primary-600 text-white shadow-pop relative overflow-hidden safe-bottom"
      >
        <div
          className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-2xl"
          aria-hidden
        />
        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" aria-hidden />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-white/70 font-semibold">
              Ta bibliothèque
            </p>
            <h4 className="font-display font-bold text-lg leading-tight">
              Tu as déjà 3 packs
            </h4>
            <p className="text-white/80 text-xs mt-0.5">
              Retrouve tes téléchargements et licences.
            </p>
          </div>
          <button
            onClick={() => alert("Ouvre Mes achats")}
            className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white text-primary text-xs font-bold shadow-soft active:scale-95 transition"
          >
            Mes achats
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.section>
    </AppShell>
  );
}
