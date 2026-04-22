import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Wallet,
  UserPlus,
  Award,
  MapPin,
  BadgeCheck,
  Download,
  Share2,
  Quote,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { creators, impactStats } from "../data/mockData";

const EASE = [0.16, 1, 0.3, 1] as const;

function useCountUp(target: number, duration = 1200, start = true): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

const MONTHS = [
  { label: "Nov", value: 3 },
  { label: "Déc", value: 5 },
  { label: "Jan", value: 6 },
  { label: "Fév", value: 4 },
  { label: "Mar", value: 8 },
  { label: "Avr", value: 8 },
];

const CITY_DOTS = [
  { name: "Tunis", x: 120, y: 55, r: 14 },
  { name: "Bizerte", x: 110, y: 30, r: 7 },
  { name: "Nabeul", x: 138, y: 65, r: 6 },
  { name: "Sousse", x: 125, y: 100, r: 10 },
  { name: "Monastir", x: 135, y: 110, r: 7 },
  { name: "Sfax", x: 120, y: 150, r: 11 },
  { name: "Kairouan", x: 95, y: 105, r: 6 },
  { name: "Gabès", x: 95, y: 180, r: 6 },
  { name: "Djerba", x: 115, y: 200, r: 6 },
];

const TESTIMONIALS = [
  {
    avatar: creators[0].avatar,
    name: "Yasmine Ben Ammar",
    handle: "@yasmine.bn",
    text:
      "Grâce au grant de la marque, j'ai pu produire ma première série de shorts sur la culture tunisienne. Un vrai coup de pouce pour ma carrière.",
  },
  {
    avatar: creators[3].avatar,
    name: "Ahmed Zaoui",
    handle: "@ahmed.ai",
    text:
      "Le partenariat m'a permis d'équiper mon studio et d'embaucher un assistant. On a touché 3x plus de monde qu'avant, mabrouk !",
  },
];

export default function ImpactPage() {
  const nav = useNavigate();

  const creatorsCount = useCountUp(impactStats.creatorsSupported);
  const invested = useCountUp(impactStats.totalInvested);
  const newCreators = useCountUp(52);
  const grants = useCountUp(8);
  const cities = useCountUp(impactStats.cities);

  const topSupported = creators.slice(0, 5);

  const maxMonth = Math.max(...MONTHS.map((m) => m.value));

  return (
    <AppShell>
      <TopBar title="Mon Impact" back />

      <div className="pb-28 safe-bottom">
        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-4 mt-4 rounded-3xl p-6 text-white shadow-pop relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #34d399 0%, #10b981 50%, #059669 100%)",
          }}
        >
          <div className="absolute inset-0 bg-dotted opacity-15" aria-hidden />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wide">
              <TrendingUp className="w-3 h-3" /> Année 2026
            </div>
            <div className="mt-3 font-display font-extrabold text-4xl leading-none tabular-nums">
              {creatorsCount}
            </div>
            <div className="mt-1 font-display font-bold text-lg leading-tight">
              créateurs soutenus
            </div>
            <div className="mt-3 text-white/90 text-xs leading-relaxed">
              +{impactStats.collabsSponsored} collabs · {impactStats.cities} villes ·{" "}
              {(impactStats.reach / 1000000).toFixed(1)}M de reach
            </div>
          </div>
        </motion.div>

        {/* Stats grid 2x2 */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
          }}
          className="px-4 mt-4 grid grid-cols-2 gap-3"
        >
          <StatCard
            icon={<Wallet className="w-4 h-4" />}
            iconBg="bg-primary/10 text-primary"
            value={`${invested.toLocaleString("fr-FR")}`}
            unit="TND"
            label="Total investi"
          />
          <StatCard
            icon={<UserPlus className="w-4 h-4" />}
            iconBg="bg-accent/10 text-accent"
            value={String(newCreators)}
            label="Créateurs nouveaux"
          />
          <StatCard
            icon={<Award className="w-4 h-4" />}
            iconBg="bg-amber-500/10 text-amber-600"
            value={String(grants)}
            label="Grants attribués"
          />
          <StatCard
            icon={<MapPin className="w-4 h-4" />}
            iconBg="bg-emerald-500/10 text-emerald-600"
            value={String(cities)}
            label="Cities touchées"
          />
        </motion.div>

        {/* Bars chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-5 card p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-display font-bold text-[15px] text-slate-900">
                Évolution des collabs
              </h3>
              <p className="text-[11px] text-slate-500">6 derniers mois</p>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold">
              <TrendingUp className="w-3 h-3" />
              +34%
            </div>
          </div>
          <svg viewBox="0 0 300 140" className="w-full h-36">
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="100%" stopColor="#818CF8" />
              </linearGradient>
            </defs>
            {MONTHS.map((m, i) => {
              const barW = 30;
              const gap = 14;
              const totalW = MONTHS.length * barW + (MONTHS.length - 1) * gap;
              const startX = (300 - totalW) / 2;
              const x = startX + i * (barW + gap);
              const maxH = 95;
              const h = (m.value / maxMonth) * maxH;
              const y = 110 - h;
              return (
                <g key={m.label}>
                  <motion.rect
                    x={x}
                    width={barW}
                    rx={8}
                    fill="url(#barGrad)"
                    initial={{ height: 0, y: 110 }}
                    whileInView={{ height: h, y }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE }}
                  />
                  <text
                    x={x + barW / 2}
                    y={128}
                    textAnchor="middle"
                    className="fill-slate-400"
                    style={{ fontSize: 10, fontWeight: 600 }}
                  >
                    {m.label}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={y - 6}
                    textAnchor="middle"
                    className="fill-slate-700"
                    style={{ fontSize: 10, fontWeight: 700 }}
                  >
                    {m.value}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Heatmap Tunisie */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-4 card p-5"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-display font-bold text-[15px] text-slate-900">
                Présence en Tunisie
              </h3>
              <p className="text-[11px] text-slate-500">Villes activées cette année</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 230 240" className="w-40 h-44 shrink-0">
              {/* Simplified Tunisia shape */}
              <path
                d="M100 10 L140 15 L150 40 L160 80 L155 120 L150 150 L140 180 L130 210 L110 225 L95 215 L85 190 L80 160 L75 130 L70 95 L75 55 L85 25 Z"
                fill="#EEF0FF"
                stroke="#C7D2FE"
                strokeWidth="1.5"
              />
              {CITY_DOTS.map((c, i) => (
                <motion.g
                  key={c.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.06, ease: EASE }}
                >
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={c.r + 4}
                    fill="#4F46E5"
                    opacity={0.15}
                  />
                  <circle cx={c.x} cy={c.y} r={c.r} fill="#4F46E5" />
                  <text
                    x={c.x + c.r + 4}
                    y={c.y + 3}
                    className="fill-slate-700"
                    style={{ fontSize: 8, fontWeight: 700 }}
                  >
                    {c.name}
                  </text>
                </motion.g>
              ))}
            </svg>
            <div className="flex-1 space-y-2 text-xs">
              <LegendDot color="#4F46E5" opacity={1} label="Forte activité (Tunis)" />
              <LegendDot color="#4F46E5" opacity={0.6} label="Moyenne (Sfax, Sousse)" />
              <LegendDot color="#4F46E5" opacity={0.3} label="Émergent (Djerba, Gabès)" />
              <p className="pt-2 text-[11px] text-slate-500 leading-relaxed">
                9 villes activées · expansion prévue sur Kasserine et Tataouine en Q3.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Top créateurs soutenus */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-4 card p-5"
        >
          <h3 className="font-display font-bold text-[15px] text-slate-900 mb-3">
            Top créateurs soutenus
          </h3>
          <ul className="space-y-3">
            {topSupported.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: EASE }}
                className="flex items-center gap-3"
              >
                <Avatar src={c.avatar} size={44} ring verified={c.verified} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm text-slate-900 truncate">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {c.stats.collabs} projets · {c.city}
                  </div>
                </div>
                <button
                  onClick={() => nav(`/creator/${c.id}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-600 transition"
                >
                  Voir profil
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        {/* Témoignages */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-4"
        >
          <h3 className="font-display font-bold text-[15px] text-slate-900 mb-3 px-1">
            Témoignages
          </h3>
          <div className="space-y-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: EASE }}
                className="card p-4"
              >
                <Quote className="w-5 h-5 text-primary/30 mb-2" />
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  « {t.text} »
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Avatar src={t.avatar} size={36} />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{t.name}</div>
                    <div className="text-[11px] text-slate-500">{t.handle}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Rapport annuel */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-4 rounded-3xl bg-hero-gradient p-5 text-white shadow-pop relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-dotted opacity-15" aria-hidden />
          <div className="relative">
            <div className="font-display font-extrabold text-lg leading-tight">
              Ton rapport annuel 2026 est prêt
            </div>
            <p className="mt-1 text-white/85 text-xs leading-relaxed">
              Données consolidées, chiffres clés et histoires à partager avec ton board.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => window.alert("Téléchargement du rapport PDF…")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-primary text-xs font-bold hover:bg-white/90 transition"
              >
                <Download className="w-4 h-4" />
                Télécharger le PDF
              </button>
              <button
                onClick={() => window.alert("Partagé sur LinkedIn ✓")}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/15 backdrop-blur text-white text-xs font-bold hover:bg-white/25 transition border border-white/20"
              >
                <Share2 className="w-4 h-4" />
                LinkedIn
              </button>
            </div>
          </div>
        </motion.section>

        {/* Badge certification */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-4 card p-5 border-2 border-fuchsia-200/70 bg-gradient-to-br from-white to-fuchsia-50"
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center shadow-pop shrink-0">
              <BadgeCheck className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-display font-bold text-[15px] text-slate-900 leading-tight">
                Soutien Écosystème Certifié 2026
              </div>
              <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                Ta marque est reconnue pour son engagement concret envers les créateurs
                tunisiens.
              </p>
              <Button
                variant="dark"
                size="sm"
                className="mt-3"
                onClick={() => nav("/certification")}
                iconRight={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Voir mon badge
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}

/* ------------------------------- Components ------------------------------- */

function StatCard({
  icon,
  iconBg,
  value,
  unit,
  label,
}: {
  icon: React.ReactNode;
  iconBg: string;
  value: string;
  unit?: string;
  label: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
      }}
      className="bg-white rounded-3xl shadow-card border border-slate-100 p-4"
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-3 ${iconBg}`}>
        {icon}
      </div>
      <div className="font-display font-extrabold text-xl text-slate-900 leading-none tabular-nums">
        {value}
        {unit && <span className="ml-1 text-xs font-bold text-slate-500">{unit}</span>}
      </div>
      <div className="mt-1 text-[11px] text-slate-500">{label}</div>
    </motion.div>
  );
}

function LegendDot({
  color,
  opacity,
  label,
}: {
  color: string;
  opacity: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-[11px] text-slate-600">
      <span
        className="inline-block w-3 h-3 rounded-full shrink-0"
        style={{ backgroundColor: color, opacity }}
      />
      {label}
    </div>
  );
}
