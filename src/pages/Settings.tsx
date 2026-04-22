import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Mail,
  Phone,
  Lock,
  Trash2,
  Globe,
  Moon,
  BellRing,
  MailOpen,
  Gift,
  Eye,
  Sparkles,
  Users,
  CreditCard,
  Receipt,
  Crown,
  HelpCircle,
  FileText,
  ShieldCheck,
  Info,
  LogOut,
  X,
  Check,
  Shield,
} from "lucide-react";
import { clsx } from "clsx";
import { useRole } from "../utils/role";
import { Repeat } from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Avatar from "../components/ui/Avatar";
import ScoreRing from "../components/ui/ScoreRing";
import { currentUser } from "../data/mockData";

type CollabVisibility = "all" | "followed" | "none";

const LANGS: { code: string; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇹🇳" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

export default function SettingsPage() {
  const navigate = useNavigate();

  // Préférences
  const [lang, setLang] = useState("fr");
  const [langOpen, setLangOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [opportunityCards, setOpportunityCards] = useState(true);

  // Confidentialité
  const [publicProfile, setPublicProfile] = useState(true);
  const [spotlightVisible, setSpotlightVisible] = useState(false);
  const [collabVisibility, setCollabVisibility] = useState<CollabVisibility>("all");

  const currentLang = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  const handleLogout = () => {
    const ok = window.confirm("Tu veux vraiment te déconnecter ?");
    if (ok) navigate("/");
  };

  const handleDelete = () => {
    const ok = window.confirm(
      "Supprimer ton compte ? Cette action est irréversible."
    );
    if (ok) alert("Demande de suppression enregistrée. On te contacte sous 48h.");
  };

  const collabLabel: Record<CollabVisibility, string> = {
    all: "Tout le monde",
    followed: "Suivis",
    none: "Personne",
  };

  return (
    <AppShell>
      <TopBar title="Paramètres" back={false} />

      <div className="pt-2 pb-8 safe-bottom">
        {/* Profil card */}
        <section className="px-4">
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => navigate("/profile")}
            className="w-full rounded-3xl p-4 bg-gradient-to-br from-surface-lavender to-white border border-primary/10 flex items-center gap-3 shadow-card active:scale-[0.99] transition"
          >
            <Avatar src={currentUser.avatar} size={56} ring verified={currentUser.verified} />
            <div className="flex-1 text-left min-w-0">
              <p className="font-display font-bold text-base text-slate-900 truncate">
                {currentUser.name}
              </p>
              <p className="text-xs text-slate-500 truncate">{currentUser.handle}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                <Sparkles className="w-3 h-3" />
                {currentUser.level} · {currentUser.city}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </motion.button>
        </section>

        {/* Compte */}
        <Section title="Compte">
          <Row
            icon={<Mail className="w-4.5 h-4.5" />}
            label="Email"
            value={currentUser.handle.replace("@", "") + "@gmail.com"}
            onClick={() => alert("Changer l'email — fonctionnalité à venir.")}
          />
          <Row
            icon={<Phone className="w-4.5 h-4.5" />}
            label="Téléphone"
            value="+216 •• ••• 789"
            onClick={() => alert("Changer le numéro — fonctionnalité à venir.")}
          />
          <Row
            icon={<Lock className="w-4.5 h-4.5" />}
            label="Mot de passe"
            value="Modifier"
            onClick={() => alert("Un email de réinitialisation a été envoyé.")}
          />
          <Row
            icon={<Trash2 className="w-4.5 h-4.5" />}
            label="Supprimer le compte"
            onClick={handleDelete}
            danger
          />
        </Section>

        {/* Préférences */}
        <Section title="Préférences">
          <Row
            icon={<Globe className="w-4.5 h-4.5" />}
            label="Langue"
            value={`${currentLang.label} ${currentLang.flag}`}
            onClick={() => setLangOpen(true)}
          />
          <ToggleRow
            icon={<Moon className="w-4.5 h-4.5" />}
            label="Mode sombre"
            hint="Bientôt disponible"
            value={darkMode}
            onChange={setDarkMode}
          />
          <ToggleRow
            icon={<BellRing className="w-4.5 h-4.5" />}
            label="Notifications push"
            value={pushNotifs}
            onChange={setPushNotifs}
          />
          <ToggleRow
            icon={<MailOpen className="w-4.5 h-4.5" />}
            label="Notifications email"
            value={emailNotifs}
            onChange={setEmailNotifs}
          />
          <ToggleRow
            icon={<Gift className="w-4.5 h-4.5" />}
            label="Opportunity cards"
            hint="Reçois les opps qui te correspondent"
            value={opportunityCards}
            onChange={setOpportunityCards}
          />
        </Section>

        {/* Confidentialité */}
        <Section title="Confidentialité">
          <ToggleRow
            icon={<Eye className="w-4.5 h-4.5" />}
            label="Profil public"
            hint="Les brands peuvent te découvrir"
            value={publicProfile}
            onChange={setPublicProfile}
          />
          <ToggleRow
            icon={<Sparkles className="w-4.5 h-4.5" />}
            label="Visible dans Talent Spotlight"
            value={spotlightVisible}
            onChange={setSpotlightVisible}
          />
          <SelectRow
            icon={<Users className="w-4.5 h-4.5" />}
            label="Demandes de collab"
            value={collabLabel[collabVisibility]}
            options={[
              { value: "all", label: "Tout le monde" },
              { value: "followed", label: "Suivis" },
              { value: "none", label: "Personne" },
            ]}
            onChange={(v) => setCollabVisibility(v as CollabVisibility)}
            current={collabVisibility}
          />
        </Section>

        {/* Abonnement */}
        <Section title="Abonnement">
          <Row
            icon={<Crown className="w-4.5 h-4.5" />}
            label="Mon plan"
            value="Premium ✨"
            valueAccent
            onClick={() => navigate("/premium")}
          />
          <Row
            icon={<CreditCard className="w-4.5 h-4.5" />}
            label="Méthode de paiement"
            value="D17 · ****4521"
            onClick={() => navigate("/wallet")}
          />
          <Row
            icon={<Receipt className="w-4.5 h-4.5" />}
            label="Factures"
            onClick={() => navigate("/wallet")}
          />
        </Section>

        {/* Score de fiabilité */}
        <section className="px-4 mt-6">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
            Score de fiabilité
          </h3>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl p-4 bg-gradient-to-br from-primary/10 via-white to-accent/10 border border-primary/10 shadow-card flex items-center gap-4"
          >
            <div className="flex-shrink-0">
              <ScoreRing value={currentUser.reliability} size={80} stroke={8} color="#4F46E5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Score actuel
              </p>
              <p className="font-display font-bold text-lg text-slate-900 mt-0.5">
                Excellent · {currentUser.level}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Top 10% des créateurs tunisiens.
              </p>
              <button
                onClick={() =>
                  alert(
                    "Comment améliorer ton score :\n\n• Réponds aux messages en < 4h\n• Livre à temps (3 projets à venir)\n• Demande un avis à chaque collab\n• Complète ton portfolio (2 pièces manquantes)"
                  )
                }
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <Shield className="w-3.5 h-3.5" />
                Comment l'améliorer →
              </button>
            </div>
          </motion.div>
        </section>

        {/* Aide & infos */}
        <Section title="Aide & infos">
          <Row
            icon={<HelpCircle className="w-4.5 h-4.5" />}
            label="Centre d'aide"
            onClick={() => alert("Centre d'aide — bientôt en ligne.")}
          />
          <Row
            icon={<FileText className="w-4.5 h-4.5" />}
            label="Conditions générales"
            onClick={() => alert("Conditions générales d'utilisation.")}
          />
          <Row
            icon={<ShieldCheck className="w-4.5 h-4.5" />}
            label="Politique de confidentialité"
            onClick={() => alert("Politique de confidentialité RGPD-compatible.")}
          />
          <Row
            icon={<Info className="w-4.5 h-4.5" />}
            label="À propos de CreatorCollab"
            value="v1.0.0"
            onClick={() =>
              alert("CreatorCollab Tunisia · Made with ❤️ in Tunis · v1.0.0")
            }
          />
        </Section>

        <RoleSwitcherSection />

        {/* Se déconnecter */}
        <section className="px-4 mt-8">
          <button
            onClick={handleLogout}
            className="w-full bg-white rounded-2xl p-4 shadow-card flex items-center justify-center gap-2 text-accent font-semibold text-sm active:scale-[0.99] transition hover:bg-accent/5"
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </button>
          <p className="text-[11px] text-slate-400 text-center mt-4">
            CreatorCollab Tunisia · v1.0.0 · Made with ❤️ à Tunis
          </p>
        </section>
      </div>

      {/* Language bottom sheet */}
      <AnimatePresence>
        {langOpen && (
          <LangSheet
            current={lang}
            onPick={(c) => {
              setLang(c);
              setLangOpen(false);
            }}
            onClose={() => setLangOpen(false)}
          />
        )}
      </AnimatePresence>
    </AppShell>
  );
}

function RoleSwitcherSection() {
  const nav = useNavigate();
  const [role, setRoleFn] = useRole();
  const isBrand = role === "brand";
  function swap() {
    const next = isBrand ? "creator" : "brand";
    setRoleFn(next);
    nav(next === "brand" ? "/brand" : "/home");
  }
  return (
    <section className="px-4 mt-6">
      <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
        Mode démo
      </h3>
      <div
        className={clsx(
          "rounded-3xl p-5 shadow-card",
          isBrand ? "bg-primary text-white" : "bg-accent text-white"
        )}
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
            <Repeat className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs opacity-80 font-semibold uppercase tracking-wide">
              Interface active
            </p>
            <p className="font-display font-bold text-lg">
              {isBrand ? "🏢 Entreprise / Marque" : "✨ Créateur"}
            </p>
          </div>
        </div>
        <p className="text-sm opacity-90 mb-4">
          {isBrand
            ? "Dashboard marque · Talent Spotlight · Grants · Certification · 49 TND/mois"
            : "Matching IA · Opportunités · Wallet · Academy · Premium 9.99 TND/mois"}
        </p>
        <button
          onClick={swap}
          className="w-full bg-white text-slate-900 rounded-full py-3 font-semibold text-sm hover:bg-white/90 active:scale-[0.99] transition"
        >
          Basculer vers {isBrand ? "✨ Créateur" : "🏢 Entreprise"}
        </button>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="px-4 mt-6">
      <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function Row({
  icon,
  label,
  value,
  valueAccent,
  danger,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  valueAccent?: boolean;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "w-full bg-white rounded-2xl p-4 shadow-card flex justify-between items-center group active:scale-[0.99] transition hover:shadow-pop",
        danger && "hover:bg-accent/5"
      )}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={clsx(
            "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
            danger ? "bg-accent/10 text-accent" : "bg-slate-100 text-slate-600"
          )}
        >
          {icon}
        </div>
        <span
          className={clsx(
            "font-semibold text-sm truncate",
            danger ? "text-accent" : "text-slate-900"
          )}
        >
          {label}
        </span>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {value && (
          <span
            className={clsx(
              "text-xs truncate max-w-[120px]",
              valueAccent ? "text-primary font-semibold" : "text-slate-500"
            )}
          >
            {value}
          </span>
        )}
        {!danger && (
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition" />
        )}
      </div>
    </button>
  );
}

function ToggleRow({
  icon,
  label,
  hint,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="w-full bg-white rounded-2xl p-4 shadow-card flex justify-between items-center">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm text-slate-900 truncate">{label}</p>
          {hint && <p className="text-[11px] text-slate-400 truncate">{hint}</p>}
        </div>
      </div>
      <Toggle value={value} onChange={onChange} label={label} />
    </div>
  );
}

function Toggle({
  value,
  onChange,
  label,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={value}
      aria-label={label}
      onClick={() => onChange(!value)}
      className={clsx(
        "relative w-11 h-6 rounded-full transition-colors duration-300 flex-shrink-0",
        value ? "bg-primary" : "bg-slate-200"
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={clsx(
          "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md",
          value ? "right-0.5" : "left-0.5"
        )}
      />
    </button>
  );
}

function SelectRow({
  icon,
  label,
  value,
  options,
  onChange,
  current,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
  current: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full bg-white rounded-2xl shadow-card overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full p-4 flex justify-between items-center active:scale-[0.99] transition"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <span className="font-semibold text-sm text-slate-900">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{value}</span>
          <ChevronRight
            className={clsx(
              "w-4 h-4 text-slate-400 transition-transform",
              open && "rotate-90"
            )}
          />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-100"
          >
            <div className="p-2 space-y-1">
              {options.map((o) => (
                <button
                  key={o.value}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={clsx(
                    "w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition",
                    current === o.value
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {o.label}
                  {current === o.value && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LangSheet({
  current,
  onPick,
  onClose,
}: {
  current: string;
  onPick: (code: string) => void;
  onClose: () => void;
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
        aria-hidden
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 400, damping: 36 }}
        className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-xl bg-white rounded-t-3xl p-5 pb-8 shadow-pop"
        role="dialog"
        aria-label="Choisir la langue"
      >
        <div className="mx-auto w-10 h-1 rounded-full bg-slate-200 mb-4" aria-hidden />
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-bold text-lg text-slate-900">Langue</h3>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 active:scale-95 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-2">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => onPick(l.code)}
              className={clsx(
                "w-full p-4 rounded-2xl flex items-center justify-between border transition active:scale-[0.99]",
                current === l.code
                  ? "bg-primary/5 border-primary/30"
                  : "bg-white border-slate-200 hover:border-slate-300"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{l.flag}</span>
                <span className="font-semibold text-sm text-slate-900">{l.label}</span>
              </div>
              {current === l.code && (
                <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </>
  );
}
