import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  ChevronRight,
  Banknote,
  CreditCard,
  Sparkles,
  Check,
  Loader2,
  Info,
} from "lucide-react";
import { clsx } from "clsx";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import { transactions, creators } from "../data/mockData";

type MethodKey = "d17" | "flouci" | "virement" | "carte";

type MethodDef = {
  key: MethodKey;
  name: string;
  tagline: string;
  logo: React.ReactNode;
};

const COMMISSION_RATE = 0.08;

function D17Logo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-700 flex items-center justify-center text-white font-display font-bold text-sm shadow-pop">
      D17
    </div>
  );
}

function FlouciLogo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-600 flex items-center justify-center text-white shadow-pop">
      <Sparkles className="w-5 h-5" />
    </div>
  );
}

function BankLogo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white shadow-pop">
      <Banknote className="w-5 h-5" />
    </div>
  );
}

function CardLogo() {
  return (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white shadow-pop">
      <CreditCard className="w-5 h-5" />
    </div>
  );
}

export default function PaymentPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [method, setMethod] = useState<MethodKey>("d17");
  const [phone, setPhone] = useState("22 345 678");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const tx = useMemo(() => transactions.find((t) => t.id === id), [id]);

  // Fallback credible si id inconnu
  const amount = tx?.amount ?? 450;
  const payeeName = tx?.from ?? creators[1].name; // Mehdi Trabelsi
  const payeeTitle = tx?.title ?? "Montage TikTok";

  const commission = Math.round(amount * COMMISSION_RATE);
  const net = amount - commission;

  const methods: MethodDef[] = [
    {
      key: "d17",
      name: "D17",
      tagline: "Paiement mobile Poste Tunisienne · sécurisé SMS",
      logo: <D17Logo />,
    },
    {
      key: "flouci",
      name: "Flouci",
      tagline: "Wallet tunisien · validation 1-clic",
      logo: <FlouciLogo />,
    },
    {
      key: "virement",
      name: "Virement bancaire",
      tagline: "RIB tunisien · 24-48h",
      logo: <BankLogo />,
    },
    {
      key: "carte",
      name: "Carte bancaire",
      tagline: "Visa · Mastercard · 3D Secure",
      logo: <CardLogo />,
    },
  ];

  function handleConfirm() {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Paiement confirmé 🎉 Ton créateur va recevoir une notification.");
      navigate("/wallet");
    }, 1500);
  }

  return (
    <AppShell hideTabBar>
      <TopBar
        title="Paiement sécurisé"
        right={
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
            <Lock className="w-3 h-3" /> Chiffré
          </span>
        }
      />

      <div className="pb-36">
        {/* Récap */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-4 mt-3 rounded-3xl p-6 bg-gradient-to-br from-surface-lavender via-white to-surface-pink border border-slate-100 shadow-card relative overflow-hidden"
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary/10 blur-2xl" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Montant à payer
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display font-bold text-5xl text-slate-900 leading-none tracking-tight">
              {amount}
            </span>
            <span className="font-display font-semibold text-xl text-slate-500">TND</span>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Pour : <span className="font-semibold text-slate-900">{payeeName}</span>
            <span className="text-slate-400"> · </span>
            <span>{payeeTitle}</span>
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-[11px] text-slate-500 bg-white/70 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200/70">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Fonds gelés jusqu&apos;à livraison validée
          </div>
        </motion.section>

        {/* Méthode */}
        <section className="mt-6 px-4">
          <h2 className="font-display font-bold text-base text-slate-900">Méthode de paiement</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Choisis comment tu veux régler. Les frais varient selon la méthode.
          </p>

          <div className="mt-3 space-y-2">
            {methods.map((m) => {
              const active = method === m.key;
              return (
                <button
                  key={m.key}
                  onClick={() => setMethod(m.key)}
                  className={clsx(
                    "w-full rounded-2xl p-3 flex items-center gap-3 text-left transition-all border",
                    active
                      ? "border-primary bg-primary/5 shadow-pop"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  )}
                  aria-pressed={active}
                >
                  {m.logo}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-slate-900">{m.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{m.tagline}</p>
                  </div>
                  <span
                    className={clsx(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                      active ? "border-primary bg-primary" : "border-slate-300 bg-white"
                    )}
                    aria-hidden
                  >
                    {active && <Check className="w-3 h-3 text-white" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Détails méthode */}
        <section className="mt-5 px-4">
          <AnimatePresence mode="wait">
            {method === "d17" && (
              <motion.div
                key="d17"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="card space-y-3"
              >
                <div>
                  <label htmlFor="d17-phone" className="text-xs font-semibold text-slate-600">
                    Numéro D17
                  </label>
                  <input
                    id="d17-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="22 345 678"
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label htmlFor="d17-code" className="text-xs font-semibold text-slate-600">
                    Code reçu par SMS
                  </label>
                  <input
                    id="d17-code"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="••••"
                    className="input-field mt-1 tracking-[0.8em] text-center font-display font-bold text-xl"
                  />
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Un code à 4 chiffres te sera envoyé par SMS.
                  </p>
                </div>
              </motion.div>
            )}

            {method === "flouci" && (
              <motion.div
                key="flouci"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="card flex items-center gap-3"
              >
                <FlouciLogo />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-slate-900">
                    Tu seras redirigé vers l&apos;app Flouci
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Valide le paiement dans Flouci, puis reviens ici.
                  </p>
                </div>
                <button
                  onClick={() => alert("Redirection vers Flouci…")}
                  className="text-xs font-semibold text-accent bg-accent/10 px-3 py-2 rounded-full"
                >
                  Ouvrir Flouci
                </button>
              </motion.div>
            )}

            {method === "virement" && (
              <motion.div
                key="virement"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="card space-y-2"
              >
                <p className="font-semibold text-sm text-slate-900">Coordonnées bancaires</p>
                <div className="rounded-2xl bg-surface-cream px-3 py-2 text-xs font-mono text-slate-700">
                  TN59 1000 6035 0000 0000 0000
                </div>
                <p className="text-[11px] text-slate-500">
                  Le créateur recevra les fonds sous 24-48h après validation.
                </p>
              </motion.div>
            )}

            {method === "carte" && (
              <motion.div
                key="carte"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="card space-y-3"
              >
                <div>
                  <label className="text-xs font-semibold text-slate-600">Numéro de carte</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="input-field mt-1 font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-600">Expiration</label>
                    <input type="text" placeholder="12/28" className="input-field mt-1 font-mono" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">CVV</label>
                    <input type="text" placeholder="•••" className="input-field mt-1 font-mono" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Récap frais */}
        <section className="mx-4 mt-5 card !p-4">
          <h3 className="font-display font-bold text-sm text-slate-900 mb-2">Récapitulatif</h3>
          <dl className="space-y-1.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Montant</dt>
              <dd className="font-semibold text-slate-900">{amount} TND</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">Commission plateforme (8%)</dt>
              <dd className="font-semibold text-rose-600">-{commission} TND</dd>
            </div>
            <div className="h-px bg-slate-100 my-2" />
            <div className="flex items-center justify-between">
              <dt className="font-display font-bold text-slate-900">Le créateur reçoit</dt>
              <dd className="font-display font-bold text-lg text-emerald-600">{net} TND</dd>
            </div>
          </dl>
        </section>

        <p className="mt-4 px-6 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          En confirmant, tu acceptes les CGV et la politique d&apos;escrow CreatorCollab.
        </p>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-xl pointer-events-auto">
          <div className="bg-white/90 backdrop-blur-xl border-t border-slate-100 px-4 pt-3 pb-5 safe-bottom">
            <button
              onClick={handleConfirm}
              disabled={loading}
              className={clsx(
                "w-full inline-flex items-center justify-center gap-2 rounded-full py-4 font-semibold text-white text-base transition-all active:scale-[0.98]",
                loading
                  ? "bg-slate-400 cursor-wait"
                  : "bg-primary hover:bg-primary-600 shadow-pop"
              )}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Traitement sécurisé…
                </>
              ) : (
                <>
                  Confirmer le paiement de {amount} TND
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
