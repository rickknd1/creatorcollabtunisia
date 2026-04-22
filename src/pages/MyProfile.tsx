import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Settings,
  MapPin,
  Star,
  Pencil,
  Crown,
  Wallet,
  Handshake,
  Award,
  GraduationCap,
  Plus,
  CheckCircle2,
  ClipboardList,
  Gem,
  Trophy,
  Bell,
  LogOut,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import { currentUser } from "../data/mockData";
import { useRole } from "../utils/role";
import { BadgeCheck, Sparkles as SparklesIcon, LayoutDashboard, BarChart3 } from "lucide-react";

function formatFollowers(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "k";
  return `${n}`;
}

const reliabilityBars = [
  { label: "Respect des délais", value: 95, color: "bg-primary" },
  { label: "Qualité livrée", value: 92, color: "bg-accent" },
  { label: "Feedback positif", value: 89, color: "bg-emerald-500" },
];

export default function MyProfilePage() {
  const navigate = useNavigate();
  const [role] = useRole();

  const handleLogout = () => {
    if (confirm("Tu veux vraiment te déconnecter ?")) {
      navigate("/login");
    }
  };

  return (
    <AppShell>
      <TopBar
        title="Mon profil"
        back={false}
        right={
          <Link
            to="/settings"
            aria-label="Paramètres"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center active:scale-95 transition"
          >
            <Settings className="w-5 h-5" />
          </Link>
        }
      />

      {/* Cover */}
      <div className="relative">
        <div
          className="h-44 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${currentUser.cover})` }}
          role="img"
          aria-label="Ma couverture"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute top-3 right-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-semibold shadow-pop">
            <Crown className="w-3.5 h-3.5" /> Mode Premium
          </span>
        </div>
      </div>

      {/* Avatar + infos */}
      <div className="px-5 -mt-12 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="p-1 rounded-full bg-white shadow-pop">
            <Avatar src={currentUser.avatar} size={96} verified={currentUser.verified} alt={currentUser.name} />
          </div>
        </motion.div>
        <motion.h1
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 font-display font-bold text-2xl text-slate-900"
        >
          {currentUser.name}
        </motion.h1>
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-1 flex items-center gap-2 flex-wrap justify-center text-sm text-slate-500"
        >
          <span>{currentUser.handle}</span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" /> {currentUser.city}
          </span>
          <span className="chip-primary !py-0.5 !px-2 !text-[11px]">{currentUser.level}</span>
        </motion.div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 w-full"
        >
          <Button
            variant="ghost"
            size="sm"
            block
            icon={<Pencil className="w-4 h-4" />}
            onClick={() => alert("Édition du profil (bientôt dispo)")}
          >
            Éditer le profil
          </Button>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="px-5 mt-5"
      >
        <div className="card grid grid-cols-4 gap-2 py-4">
          <Stat label="Followers" value={formatFollowers(currentUser.followers)} />
          <Stat label="Collabs" value={`${currentUser.stats.collabs}`} />
          <Stat
            label="Note"
            value={
              <span className="inline-flex items-center gap-0.5">
                {currentUser.stats.avgRating}
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              </span>
            }
          />
          <Stat
            label="Fiabilité"
            value={<span>{currentUser.reliability}<span className="text-slate-400 text-xs">/100</span></span>}
          />
        </div>
      </motion.div>

      {/* Quick actions 2x2 */}
      <Section title="Raccourcis" delay={0.26}>
        <div className="grid grid-cols-2 gap-3">
          <QuickAction
            to="/wallet"
            icon={<Wallet className="w-5 h-5" />}
            label="Wallet"
            value="1 250 TND"
            tone="primary"
          />
          <QuickAction
            to="/project/p1"
            icon={<Handshake className="w-5 h-5" />}
            label="Mes collabs"
            value="3 actives"
            tone="accent"
          />
          <QuickAction
            to="/certification"
            icon={<Award className="w-5 h-5" />}
            label="Certifications"
            value="Écosystème"
            tone="emerald"
          />
          <QuickAction
            to="/academy"
            icon={<GraduationCap className="w-5 h-5" />}
            label="Academy"
            value="60% complété"
            tone="violet"
          />
        </div>
      </Section>

      {/* Mon portfolio */}
      <Section
        title="Mon portfolio"
        delay={0.3}
        right={<button className="text-xs text-primary font-semibold">Gérer</button>}
      >
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => alert("Ajouter un item au portfolio")}
            className="aspect-square rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 text-primary flex flex-col items-center justify-center gap-1 active:scale-95 transition"
            aria-label="Ajouter un item"
          >
            <Plus className="w-6 h-6" />
            <span className="text-[11px] font-semibold">Ajouter</span>
          </button>
          {currentUser.portfolio.slice(0, 5).map((item) => (
            <div
              key={item.id}
              className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 group"
            >
              <img
                src={item.cover}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <span className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 text-white text-[11px] font-medium truncate text-left">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </Section>

      {/* Score fiabilité */}
      <Section title="Score de fiabilité" delay={0.34}>
        <div className="card py-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wide">Ton score</div>
              <div className="font-display font-bold text-5xl text-primary leading-none mt-1">
                {currentUser.reliability}
                <span className="text-slate-300 text-xl">/100</span>
              </div>
              <div className="inline-flex items-center gap-1 mt-2 text-xs text-emerald-600 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> +4 ce mois
              </div>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {reliabilityBars.map((b) => (
              <div key={b.label}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">{b.label}</span>
                  <span className="text-slate-400">{b.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${b.value}%` }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${b.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => alert("Tips pour booster ton score : livre à temps, demande du feedback, sois précis dans les briefs.")}
            className="mt-4 inline-flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
          >
            Comment l'améliorer ? <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </Section>

      {/* Menu liste */}
      <Section title={role === "brand" ? "Mon espace marque" : "Mon espace"} delay={0.38}>
        <div className="space-y-2">
          {role === "brand" ? (
            <>
              <MenuItem
                to="/brand"
                icon={<LayoutDashboard className="w-5 h-5" />}
                emoji="🏢"
                label="Dashboard marque"
                sub="Plan Entreprise Support · 49 TND/mois"
                tone="primary"
              />
              <MenuItem
                to="/brand/spotlight"
                icon={<SparklesIcon className="w-5 h-5" />}
                emoji="✨"
                label="Talent Spotlight"
                sub="Découvre les créateurs authentiques"
                tone="accent"
              />
              <MenuItem
                to="/grants"
                icon={<Trophy className="w-5 h-5" />}
                emoji="🏆"
                label="Mes Creator Grants"
                sub="2 actifs · 47 candidatures"
                tone="amber"
              />
              <MenuItem
                to="/brand/impact"
                icon={<BarChart3 className="w-5 h-5" />}
                emoji="📊"
                label="Dashboard Impact RSE"
                sub="128 créateurs soutenus"
                tone="violet"
              />
              <MenuItem
                to="/certification"
                icon={<BadgeCheck className="w-5 h-5" />}
                emoji="🎖"
                label="Badge Soutien Écosystème"
                sub="299 TND/an · certification officielle"
                tone="primary"
              />
            </>
          ) : (
            <>
              <MenuItem
                to="/opportunities"
                icon={<ClipboardList className="w-5 h-5" />}
                emoji="🎯"
                label="Opportunités publiées"
                sub="2 ouvertes"
                tone="primary"
              />
              <MenuItem
                to="/premium"
                icon={<Gem className="w-5 h-5" />}
                emoji="💎"
                label="Passer Premium"
                sub="9.99 TND/mois · matching illimité"
                tone="accent"
              />
              <MenuItem
                to="/grants"
                icon={<Trophy className="w-5 h-5" />}
                emoji="🏆"
                label="Creator Grants"
                sub="3 ouverts à candidature"
                tone="amber"
              />
              <MenuItem
                to="/academy"
                icon={<GraduationCap className="w-5 h-5" />}
                emoji="🎓"
                label="Mon Academy"
                sub="60% complété"
                tone="violet"
              />
              <MenuItem
                to="/notifications"
                icon={<Bell className="w-5 h-5" />}
                emoji="📩"
                label="Notifications"
                sub="2 non lues"
                tone="primary"
              />
            </>
          )}
          <button
            onClick={handleLogout}
            className="w-full card flex items-center justify-between py-4 text-left active:scale-[0.99] transition hover:bg-accent/5"
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <LogOut className="w-5 h-5" />
              </span>
              <div>
                <div className="font-display font-semibold text-accent">Déconnexion</div>
                <div className="text-xs text-slate-400">À très vite 👋</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </Section>

      <div className="safe-bottom h-4" />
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
      initial={{ y: 16, opacity: 0 }}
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

const toneMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  emerald: "bg-emerald-500/10 text-emerald-600",
  violet: "bg-violet-500/10 text-violet-600",
  amber: "bg-amber-500/10 text-amber-600",
};

function QuickAction({
  to,
  icon,
  label,
  value,
  tone,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: keyof typeof toneMap | string;
}) {
  return (
    <Link
      to={to}
      className="card py-4 flex flex-col gap-2 active:scale-[0.98] transition hover:shadow-pop"
    >
      <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${toneMap[tone] ?? toneMap.primary}`}>
        {icon}
      </span>
      <div>
        <div className="font-display font-bold text-slate-900 text-base leading-tight">{value}</div>
        <div className="text-xs text-slate-400 mt-0.5">{label}</div>
      </div>
    </Link>
  );
}

function MenuItem({
  to,
  icon,
  emoji,
  label,
  sub,
  tone,
}: {
  to: string;
  icon: React.ReactNode;
  emoji: string;
  label: string;
  sub?: string;
  tone: keyof typeof toneMap | string;
}) {
  return (
    <Link
      to={to}
      className="card flex items-center justify-between py-3.5 active:scale-[0.99] transition hover:shadow-pop"
    >
      <div className="flex items-center gap-3">
        <span className={`w-10 h-10 rounded-full flex items-center justify-center ${toneMap[tone] ?? toneMap.primary}`}>
          {icon}
        </span>
        <div>
          <div className="font-display font-semibold text-slate-900 flex items-center gap-1.5">
            <span aria-hidden>{emoji}</span> {label}
          </div>
          {sub && <div className="text-xs text-slate-400">{sub}</div>}
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-300" />
    </Link>
  );
}
