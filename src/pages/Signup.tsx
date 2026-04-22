import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  Building2,
  ChevronLeft,
  ArrowRight,
  AtSign,
  User,
  Mail,
  MapPin,
  Check,
} from "lucide-react";
import Logo from "../components/ui/Logo";
import Button from "../components/ui/Button";
import { categories } from "../data/mockData";
import { setRole as persistRole } from "../utils/role";

type Role = "creator" | "brand" | null;

const CITIES = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Sfax",
  "Sousse",
  "Monastir",
  "Nabeul",
  "Bizerte",
  "Gabès",
  "Kairouan",
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

export default function SignupPage() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [role, setRole] = useState<Role>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    handle: "",
    email: "",
    city: "Tunis",
    category: "video",
  });
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [timer, setTimer] = useState(43);

  useEffect(() => {
    if (step !== 3) return;
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [step, timer]);

  useEffect(() => {
    if (step === 3) {
      setTimer(43);
      setTimeout(() => inputsRef.current[0]?.focus(), 200);
    }
  }, [step]);

  const step1Valid = role !== null;
  const step2Valid = useMemo(
    () =>
      formData.firstName.trim().length > 1 &&
      formData.lastName.trim().length > 1 &&
      formData.handle.trim().length > 1 &&
      /\S+@\S+\.\S+/.test(formData.email),
    [formData]
  );
  const otpComplete = otp.every((d) => d.length === 1);

  function goNext() {
    setDirection(1);
    setStep((s) => Math.min(3, s + 1));
  }
  function goBack() {
    if (step === 1) {
      nav(-1);
      return;
    }
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  }

  function handleOtpChange(index: number, value: string) {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = clean;
    setOtp(next);
    if (clean && index < otp.length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handleOtpKey(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = [...otp];
    for (let i = 0; i < 6; i++) next[i] = pasted[i] ?? "";
    setOtp(next);
    const focusIdx = Math.min(pasted.length, 5);
    inputsRef.current[focusIdx]?.focus();
  }

  function verify() {
    if (!otpComplete) return;
    if (role) persistRole(role);
    nav(role === "brand" ? "/brand" : "/home");
  }

  const timerLabel = `0:${timer.toString().padStart(2, "0")}`;

  return (
    <div className="min-h-screen bg-surface-cream flex flex-col">
      <div className="px-4 py-3 flex items-center gap-3">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-full bg-white/80 border border-slate-200/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
          aria-label="Retour"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 flex items-center gap-2" aria-label={`Étape ${step} sur 3`}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i <= step ? "bg-primary" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-500 tabular-nums">{step}/3</span>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pb-10 overflow-hidden">
        <div className="w-full max-w-sm mt-4 mb-6 flex items-center justify-center">
          <Logo size={48} />
        </div>

        <div className="w-full max-w-sm flex-1 relative">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 1 && (
              <motion.div
                key="step1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <h1 className="font-display font-bold text-3xl text-slate-900">Tu es… ?</h1>
                <p className="text-slate-500 text-sm mt-2">
                  Choisis ce qui te décrit le mieux — tu pourras ajuster plus tard.
                </p>

                <div className="mt-8 space-y-4">
                  <RoleCard
                    selected={role === "creator"}
                    onClick={() => setRole("creator")}
                    icon={<Sparkles className="w-6 h-6" />}
                    title="Créateur"
                    description="Je crée du contenu et je cherche des collabs"
                    tone="accent"
                  />
                  <RoleCard
                    selected={role === "brand"}
                    onClick={() => setRole("brand")}
                    icon={<Building2 className="w-6 h-6" />}
                    title="Entreprise / Marque"
                    description="Je veux soutenir les créateurs tunisiens"
                    tone="primary"
                  />
                </div>

                <div className="mt-10">
                  <Button
                    variant="primary"
                    size="lg"
                    block
                    disabled={!step1Valid}
                    onClick={goNext}
                    iconRight={<ArrowRight className="w-5 h-5" />}
                  >
                    Continuer
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <h1 className="font-display font-bold text-3xl text-slate-900">
                  Dis-nous qui tu es
                </h1>
                <p className="text-slate-500 text-sm mt-2">
                  On personnalisera ton expérience à partir de ces infos.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <TextField
                      icon={<User className="w-5 h-5" />}
                      placeholder="Prénom"
                      value={formData.firstName}
                      onChange={(v) => setFormData({ ...formData, firstName: v })}
                    />
                    <TextField
                      placeholder="Nom"
                      value={formData.lastName}
                      onChange={(v) => setFormData({ ...formData, lastName: v })}
                    />
                  </div>

                  <TextField
                    icon={<AtSign className="w-5 h-5" />}
                    placeholder="ton.handle"
                    value={formData.handle}
                    onChange={(v) =>
                      setFormData({ ...formData, handle: v.replace(/^@/, "").replace(/\s/g, "") })
                    }
                  />

                  <TextField
                    icon={<Mail className="w-5 h-5" />}
                    placeholder="Email"
                    type="email"
                    value={formData.email}
                    onChange={(v) => setFormData({ ...formData, email: v })}
                  />

                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition appearance-none"
                      aria-label="Ville"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2 mt-2 uppercase tracking-wider">
                      Catégorie principale
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {categories
                        .filter((c) => c.key !== "all")
                        .map((cat) => {
                          const active = formData.category === cat.key;
                          return (
                            <button
                              key={cat.key}
                              type="button"
                              onClick={() => setFormData({ ...formData, category: cat.key })}
                              className={`px-4 py-2 rounded-full text-sm font-semibold border transition active:scale-95 ${
                                active
                                  ? "bg-primary text-white border-primary shadow-pop"
                                  : "bg-white text-slate-700 border-slate-200 hover:border-primary/40"
                              }`}
                              aria-pressed={active}
                            >
                              {cat.label}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    variant="primary"
                    size="lg"
                    block
                    disabled={!step2Valid}
                    onClick={goNext}
                    iconRight={<ArrowRight className="w-5 h-5" />}
                  >
                    Recevoir le code
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                <h1 className="font-display font-bold text-3xl text-slate-900">Entre le code</h1>
                <p className="text-slate-500 text-sm mt-2">
                  Envoyé par SMS au <span className="font-semibold text-slate-700">+216 22 345 678</span>
                </p>

                <div className="mt-8 flex justify-center gap-2">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        inputsRef.current[i] = el;
                      }}
                      type="tel"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKey(i, e)}
                      onPaste={handleOtpPaste}
                      aria-label={`Chiffre ${i + 1}`}
                      className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-display font-bold rounded-2xl bg-white border-2 transition ${
                        digit
                          ? "border-primary text-primary shadow-pop"
                          : "border-slate-200 text-slate-900"
                      } focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20`}
                    />
                  ))}
                </div>

                <div className="mt-6 text-center">
                  {timer > 0 ? (
                    <p className="text-sm text-slate-500">
                      Renvoyer le code dans{" "}
                      <span className="font-semibold text-slate-700 tabular-nums">{timerLabel}</span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setTimer(43);
                        alert("Nouveau code envoyé");
                      }}
                      className="text-sm font-semibold text-accent hover:text-accent-600 transition"
                    >
                      Renvoyer le code
                    </button>
                  )}
                </div>

                <div className="mt-8">
                  <Button
                    variant="primary"
                    size="lg"
                    block
                    disabled={!otpComplete}
                    onClick={verify}
                    iconRight={<Check className="w-5 h-5" />}
                  >
                    Vérifier
                  </Button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDirection(-1);
                    setStep(2);
                  }}
                  className="mt-5 text-sm font-semibold text-primary hover:text-primary-600 transition mx-auto"
                >
                  Changer le numéro
                </button>

                <p className="mt-6 text-center text-xs text-slate-400">
                  Mabrouk, t'es bientôt chez toi 🎉
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {step === 1 && (
          <p className="mt-8 text-sm text-slate-500 text-center">
            Tu as déjà un compte ?{" "}
            <Link to="/login" className="font-semibold text-primary hover:text-primary-600">
              Se connecter
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

function RoleCard({
  selected,
  onClick,
  icon,
  title,
  description,
  tone,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
  tone: "primary" | "accent";
}) {
  const ring = selected
    ? tone === "accent"
      ? "border-accent ring-4 ring-accent/15"
      : "border-primary ring-4 ring-primary/15"
    : "border-slate-200";
  const iconBg = tone === "accent" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full text-left rounded-3xl bg-white border-2 ${ring} p-5 flex items-center gap-4 transition-all duration-300 active:scale-[0.98] hover:shadow-card`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-bold text-lg text-slate-900">{title}</h3>
          {selected && (
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center ${
                tone === "accent" ? "bg-accent" : "bg-primary"
              }`}
              aria-hidden="true"
            >
              <Check className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
          )}
        </div>
        <p className="text-slate-500 text-sm mt-0.5">{description}</p>
      </div>
    </button>
  );
}

function TextField({
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  icon?: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          {icon}
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`w-full ${icon ? "pl-12" : "pl-4"} pr-4 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition`}
      />
    </div>
  );
}
