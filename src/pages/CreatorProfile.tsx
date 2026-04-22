import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  Share2,
  MoreHorizontal,
  Heart,
  Send,
  MapPin,
  Star,
  Shield,
  Users,
  Handshake,
  Play,
  Camera,
  Music2,
  Plus,
  Sparkles,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import ScoreRing from "../components/ui/ScoreRing";
import { creators } from "../data/mockData";

function formatFollowers(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "k";
  return `${n}`;
}

const portfolioTypeIcon = {
  video: Play,
  photo: Camera,
  audio: Music2,
} as const;

const highlights = [
  { label: "Campagnes", img: "https://picsum.photos/seed/h1/80" },
  { label: "BTS", img: "https://picsum.photos/seed/h2/80" },
  { label: "Mode", img: "https://picsum.photos/seed/h3/80" },
  { label: "Ramadan", img: "https://picsum.photos/seed/h4/80" },
  { label: "Voyage", img: "https://picsum.photos/seed/h5/80" },
];

export default function CreatorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const creator = creators.find((c) => c.id === id) ?? creators[0];
  const recentCollabs = creators.filter((c) => c.id !== creator.id).slice(0, 5);

  return (
    <AppShell hideTabBar>
      {/* Cover + TopBar transparent */}
      <div className="relative">
        <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            aria-label="Retour"
            className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center active:scale-95 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => alert("Lien copié ✨")}
              aria-label="Partager"
              className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center active:scale-95 transition"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              aria-label="Plus d'options"
              className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md text-white flex items-center justify-center active:scale-95 transition"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div
          className="h-56 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${creator.cover})` }}
          role="img"
          aria-label={`Couverture de ${creator.name}`}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </div>

      {/* Avatar XL + infos */}
      <div className="px-5 -mt-12 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="p-1 rounded-full bg-white shadow-pop">
            <Avatar src={creator.avatar} size={96} verified={creator.verified} alt={creator.name} />
          </div>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 flex items-center gap-2"
        >
          <h1 className="font-display font-bold text-2xl text-slate-900">{creator.name}</h1>
          {creator.verified && (
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold">
              ✓
            </span>
          )}
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-1 flex items-center gap-2 flex-wrap justify-center text-sm text-slate-500"
        >
          <span>{creator.handle}</span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {creator.city}
          </span>
          <span className="chip-primary !py-0.5 !px-2 !text-[11px]">{creator.level}</span>
        </motion.div>

        {/* Stories highlights */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 w-full overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-3 pb-2 px-1 justify-center">
            {highlights.map((h) => (
              <button
                key={h.label}
                className="flex flex-col items-center gap-1 active:scale-95 transition"
              >
                <span className="p-[2px] rounded-full bg-gradient-to-br from-primary to-accent">
                  <span className="block p-[2px] bg-white rounded-full">
                    <img
                      src={h.img}
                      alt={h.label}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </span>
                </span>
                <span className="text-[11px] text-slate-600 max-w-[60px] truncate">{h.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 w-full flex items-center gap-2"
        >
          <Button
            variant="accent"
            block
            icon={<Handshake className="w-4 h-4" />}
            onClick={() => navigate("/create/collab")}
          >
            Proposer une collab
          </Button>
          <button
            onClick={() => alert("Ajouté à tes favoris ❤️")}
            aria-label="Ajouter aux favoris"
            className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95 transition shadow-soft"
          >
            <Heart className="w-5 h-5" />
          </button>
          <Link
            to={`/chat/${creator.id}`}
            aria-label="Envoyer un message"
            className="w-11 h-11 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95 transition shadow-soft"
          >
            <Send className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 mt-6"
      >
        <div className="card grid grid-cols-4 gap-2 py-4">
          <Stat label="Followers" value={formatFollowers(creator.followers)} />
          <Stat label="Collabs" value={`${creator.stats.collabs}`} />
          <Stat
            label="Note"
            value={
              <span className="inline-flex items-center gap-0.5">
                {creator.stats.avgRating}
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              </span>
            }
          />
          <Stat
            label="Fiabilité"
            value={<span>{creator.reliability}<span className="text-slate-400 text-xs">/100</span></span>}
          />
        </div>
      </motion.div>

      {/* À propos */}
      <Section title="À propos" delay={0.35}>
        <p className="text-slate-600 text-sm leading-relaxed">{creator.bio}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {creator.niches.map((n) => (
            <span key={n} className="chip-primary">
              {n}
            </span>
          ))}
        </div>
      </Section>

      {/* Portfolio */}
      <Section title="Portfolio" delay={0.4} right={<span className="text-xs text-slate-400">{creator.portfolio.length} items</span>}>
        {creator.portfolio.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {creator.portfolio.map((item) => {
              const Icon = portfolioTypeIcon[item.type];
              return (
                <button
                  key={item.id}
                  onClick={() => alert(`Ouvrir : ${item.title}`)}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100 active:scale-95 transition"
                  aria-label={item.title}
                >
                  <img
                    src={item.cover}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-medium">
                    <Icon className="w-2.5 h-2.5" />
                    {item.type}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 text-white text-[11px] font-medium truncate text-left">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-sm text-slate-400 text-center py-6">Aucun item pour l'instant.</div>
        )}
      </Section>

      {/* Compatibilité */}
      <Section title="Compatibilité avec toi" delay={0.45}>
        <div className="card flex items-center gap-4 py-4">
          <ScoreRing value={creator.compatibility ?? 80} size={90} stroke={8} />
          <div className="flex-1">
            <div className="font-display font-semibold text-slate-900">Chimie créative</div>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Style, ton et audience s'alignent bien. Regarde l'analyse pour tout voir.
            </p>
            <Link
              to={`/match/${creator.id}`}
              className="mt-2 inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
            >
              Voir l'analyse complète <Sparkles className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Récentes collabs */}
      <Section
        title="Récentes collabs"
        delay={0.5}
        right={<span className="text-xs text-slate-400">{recentCollabs.length}</span>}
      >
        <div className="card py-4 flex items-center justify-between">
          <div className="flex -space-x-3">
            {recentCollabs.map((c) => (
              <Link
                key={c.id}
                to={`/creator/${c.id}`}
                className="rounded-full ring-2 ring-white hover:translate-y-[-2px] transition"
                aria-label={c.name}
              >
                <Avatar src={c.avatar} size={40} alt={c.name} />
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Users className="w-4 h-4" />
            <span>{creator.stats.projects} projets</span>
          </div>
        </div>
      </Section>

      {/* Spacer final */}
      <div className="h-10" />
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-display font-bold text-slate-900 text-base">{value}</span>
      <span className="text-[11px] text-slate-400 mt-0.5">{label}</span>
    </div>
  );
}

function Section({
  title,
  children,
  right,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.section
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="px-5 mt-6"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-bold text-slate-900">{title}</h2>
        {right}
      </div>
      {children}
    </motion.section>
  );
}

// Ensure lucide imports used (keep tree-shake happy)
void Shield;
void Plus;
