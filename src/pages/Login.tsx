import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Phone, Lock, Apple, ArrowRight } from "lucide-react";
import Logo from "../components/ui/Logo";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import { setRole as persistRole } from "../utils/role";

function detectIdentifier(value: string): "email" | "phone" | "empty" {
  if (!value.trim()) return "empty";
  if (/^[+0-9]/.test(value.trim())) return "phone";
  return "email";
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 5.1 29.3 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.2-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 5.1 29.3 3 24 3 16 3 9 7.7 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.4-4.5 2.3-7.2 2.3-5.2 0-9.6-3.3-11.3-8l-6.5 5C9 41.2 16 45 24 45z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.2 5.2c-.4.4 6.6-4.8 6.6-14.8 0-1.2-.1-2.4-.4-3.5z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const nav = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginRole, setLoginRole] = useState<"creator" | "brand">("creator");

  const kind = useMemo(() => detectIdentifier(identifier), [identifier]);
  const canSubmit = identifier.trim().length > 3 && password.length >= 4;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      persistRole(loginRole);
      nav(loginRole === "brand" ? "/brand" : "/home");
    }, 500);
  }

  return (
    <div className="min-h-screen bg-surface-cream flex flex-col">
      <TopBar back transparent />

      <div className="flex-1 flex flex-col items-center px-6 pt-4 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm flex flex-col items-center"
        >
          <div className="mb-6 mt-2">
            <Logo size={64} animated />
          </div>

          <h1 className="font-display font-bold text-3xl text-slate-900 text-center">
            Bienvenue !
          </h1>
          <p className="text-slate-500 text-sm mt-2 text-center">
            Connecte-toi pour retrouver tes collabs
          </p>

          <div className="w-full mt-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 text-center">
              Je me connecte en tant que
            </p>
            <div className="grid grid-cols-2 gap-2 bg-white rounded-full p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setLoginRole("creator")}
                className={`py-2.5 rounded-full text-sm font-semibold transition ${
                  loginRole === "creator"
                    ? "bg-accent text-white shadow-pop"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                ✨ Créateur
              </button>
              <button
                type="button"
                onClick={() => setLoginRole("brand")}
                className={`py-2.5 rounded-full text-sm font-semibold transition ${
                  loginRole === "brand"
                    ? "bg-primary text-white shadow-pop"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                🏢 Entreprise
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="w-full mt-5 space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                {kind === "phone" ? (
                  <Phone className="w-5 h-5" />
                ) : (
                  <Mail className="w-5 h-5" />
                )}
              </div>
              <input
                type="text"
                inputMode={kind === "phone" ? "tel" : "email"}
                autoComplete={kind === "phone" ? "tel" : "email"}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Email ou numéro de téléphone"
                aria-label="Email ou numéro de téléphone"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                autoComplete="current-password"
                aria-label="Mot de passe"
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 transition"
                aria-label={showPassword ? "Cacher le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => alert("Un lien sera envoyé à ton email")}
                className="text-sm font-semibold text-accent hover:text-accent-600 transition"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              block
              disabled={!canSubmit || loading}
              iconRight={!loading ? <ArrowRight className="w-5 h-5" /> : undefined}
            >
              {loading ? "Connexion…" : "Se connecter"}
            </Button>
          </form>

          <div className="w-full flex items-center gap-3 my-8">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 uppercase tracking-wider">
              ou continuer avec
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="w-full grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => alert("Connexion Google bientôt disponible")}
              className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-white border border-slate-200 text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.98] transition"
              aria-label="Se connecter avec Google"
            >
              <GoogleIcon />
              Google
            </button>
            <button
              type="button"
              onClick={() => alert("Connexion Apple bientôt disponible")}
              className="flex items-center justify-center gap-2 py-3.5 rounded-full bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition"
              aria-label="Se connecter avec Apple"
            >
              <Apple className="w-5 h-5" />
              Apple
            </button>
          </div>

          <p className="mt-10 text-sm text-slate-500 text-center">
            Pas encore de compte ?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:text-primary-600">
              S'inscrire
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
