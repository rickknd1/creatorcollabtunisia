import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileText,
  Users2,
  Target,
  Coins,
  CalendarCheck,
  Scale,
  Handshake,
  Check,
  Sparkles,
  Eraser,
} from "lucide-react";
import AppShell from "../components/ui/AppShell";
import TopBar from "../components/ui/TopBar";
import Button from "../components/ui/Button";
import Logo from "../components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

type Point = { x: number; y: number };

function SignaturePad({
  onDrawn,
  disabled,
}: {
  onDrawn: (hasInk: boolean) => void;
  disabled?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<Point | null>(null);
  const hasInk = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#4F46E5";
    ctx.lineWidth = 2.2;
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return;
    e.preventDefault();
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    drawing.current = true;
    last.current = getPoint(e);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || disabled) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !last.current) return;
    const p = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    if (!hasInk.current) {
      hasInk.current = true;
      onDrawn(true);
    }
  };

  const end = () => {
    drawing.current = false;
    last.current = null;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasInk.current = false;
    onDrawn(false);
  };

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerLeave={end}
        onPointerCancel={end}
        aria-label="Zone de signature"
        className="w-full h-[160px] rounded-2xl bg-white border-2 border-dashed border-primary/30 touch-none cursor-crosshair"
      />
      {!hasInk.current && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="italic text-slate-400 text-sm">Signer ici ✍️</span>
        </div>
      )}
      <button
        type="button"
        onClick={clear}
        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:text-accent transition"
        aria-label="Effacer la signature"
      >
        <Eraser className="w-4 h-4" />
      </button>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Users2;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-display font-bold text-[11px] tracking-widest uppercase text-slate-700">
          {title}
        </h3>
      </div>
      <div className="pl-9 text-[13px] text-slate-700 leading-relaxed">{children}</div>
    </div>
  );
}

export default function ContractPage() {
  const nav = useNavigate();
  const [signedA, setSignedA] = useState(false);
  const [hasInkA, setHasInkA] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const sign = () => {
    if (!hasInkA) {
      setToast("Dessine ta signature d'abord ✍️");
      setTimeout(() => setToast(null), 1800);
      return;
    }
    setSignedA(true);
    setToast("Signé avec succès 🎉");
    setTimeout(() => {
      nav("/project/p1");
    }, 1100);
  };

  return (
    <AppShell hideTabBar>
      <div className="min-h-screen bg-gradient-to-b from-surface-lavender via-white to-surface-cream pb-40">
        <TopBar
          title="Contrat Simplifié"
          right={
            <button
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 active:scale-95 transition"
              aria-label="Télécharger le contrat"
              onClick={() => setToast("PDF téléchargé 📄")}
            >
              <Download className="w-5 h-5" />
            </button>
          }
        />

        {/* Banner status */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mx-4 mt-3"
        >
          <div className="flex items-center gap-3 rounded-2xl bg-primary/5 border border-primary/15 px-4 py-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-pop">
                {signedA ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <Clock className="w-5 h-5" />
                )}
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-slate-900 text-sm">
                {signedA ? "Signé · En attente de Mehdi" : "Prêt à signer"}
              </div>
              <div className="text-[11px] text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Conforme au droit tunisien
              </div>
            </div>
            <span className="chip-primary text-[10px]">v1.0</span>
          </div>
        </motion.div>

        {/* Document card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
          className="relative mx-4 mt-5"
        >
          <div
            className="relative bg-white rounded-3xl shadow-card p-6 overflow-hidden"
            style={{
              clipPath:
                "polygon(26px 0, 100% 0, 100% 100%, 0 100%, 0 26px)",
            }}
          >
            {/* Corner fold */}
            <div className="absolute top-0 left-0 w-8 h-8 bg-surface-lavender" />
            <div className="absolute top-0 left-0 w-8 h-8">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 to-transparent" />
            </div>

            {/* Header */}
            <div className="flex items-start gap-3 pb-4 border-b border-slate-100">
              <Logo size={36} />
              <div className="flex-1">
                <div className="font-display font-extrabold text-slate-900 text-[15px] leading-tight tracking-tight">
                  ACCORD DE COLLABORATION CRÉATIVE
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Référence : <span className="font-mono text-slate-700">#CC-2026-0142</span> ·
                  Tunis, le 22/04/2026
                </div>
              </div>
            </div>

            {/* PARTIES */}
            <Section icon={Users2} title="Parties">
              <div className="grid grid-cols-2 gap-2 -ml-0">
                <div className="rounded-xl bg-surface-lavender/60 border border-primary/10 p-3">
                  <div className="text-[10px] uppercase tracking-wide text-primary font-bold">
                    Partie A
                  </div>
                  <div className="font-semibold text-slate-900 text-sm mt-0.5">
                    Nour Mansouri
                  </div>
                  <div className="text-[11px] text-slate-500">@nour.mansouri</div>
                </div>
                <div className="rounded-xl bg-surface-pink/50 border border-accent/15 p-3">
                  <div className="text-[10px] uppercase tracking-wide text-accent font-bold">
                    Partie B
                  </div>
                  <div className="font-semibold text-slate-900 text-sm mt-0.5">
                    Mehdi Trabelsi
                  </div>
                  <div className="text-[11px] text-slate-500">@mehdi.cuts</div>
                </div>
              </div>
            </Section>

            {/* OBJET */}
            <Section icon={Target} title="Objet">
              <p>
                Les parties conviennent de collaborer sur la série TikTok{" "}
                <span className="font-semibold text-slate-900">
                  « Ramadan Mood 2026 »
                </span>
                , composée de 5 épisodes, à livrer avant le{" "}
                <span className="font-semibold">30 mai 2026</span>.
              </p>
            </Section>

            {/* RÉPARTITION */}
            <Section icon={Coins} title="Répartition des revenus">
              <div className="rounded-xl overflow-hidden border border-slate-200">
                <table className="w-full text-[12px]">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="text-left px-3 py-2 font-semibold">Partenaire</th>
                      <th className="text-left px-3 py-2 font-semibold">Rôle</th>
                      <th className="text-right px-3 py-2 font-semibold">Part</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    <tr className="border-t border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-900">Nour</td>
                      <td className="px-3 py-2 text-slate-600">Vidéaste</td>
                      <td className="px-3 py-2 text-right font-bold text-primary">60%</td>
                    </tr>
                    <tr className="border-t border-slate-100">
                      <td className="px-3 py-2 font-medium text-slate-900">Mehdi</td>
                      <td className="px-3 py-2 text-slate-600">Monteur</td>
                      <td className="px-3 py-2 text-right font-bold text-accent">40%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            {/* LIVRABLES */}
            <Section icon={CalendarCheck} title="Livrables & délais">
              <ul className="space-y-1.5">
                {[
                  { date: "28 avril", label: "Brief créatif validé" },
                  { date: "10 mai", label: "V1 des 5 épisodes" },
                  { date: "25 mai", label: "Livraison finale & master" },
                ].map((d) => (
                  <li key={d.date} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-slate-900 font-semibold">{d.date}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-600">{d.label}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {/* PROPRIÉTÉ */}
            <Section icon={FileText} title="Propriété intellectuelle">
              <p>
                <span className="font-bold text-slate-900">100%</span> conservée par
                les créateurs. La plateforme CreatorCollab agit uniquement comme
                facilitateur.
              </p>
            </Section>

            {/* PAIEMENTS */}
            <Section icon={Handshake} title="Paiements">
              <p>
                Via CreatorCollab — commission{" "}
                <span className="font-bold text-slate-900">8%</span>. Versement
                sous <span className="font-bold">48h</span> après livraison via
                D17 / Flouci / virement.
              </p>
            </Section>

            {/* RÉSOLUTION */}
            <Section icon={Scale} title="Résolution de conflits">
              <p>
                Médiation CreatorCollab en 1ère instance. À défaut, juridiction
                de <span className="font-semibold text-slate-900">Tunis</span>.
              </p>
            </Section>

            <div className="mt-6 pt-4 border-t border-dashed border-slate-200 flex items-center gap-2 text-[11px] text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Contrat généré automatiquement par CreatorCollab · v1.0
            </div>
          </div>
        </motion.div>

        {/* SIGNATURES */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
          className="mx-4 mt-6"
        >
          <h2 className="font-display font-bold text-slate-900 text-lg mb-3 flex items-center gap-2">
            Signatures
            <span className="text-[11px] font-normal text-slate-500">
              · électroniques
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Partie A */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-primary font-bold">
                    Partie A
                  </div>
                  <div className="font-semibold text-slate-900 text-sm">
                    Nour Mansouri
                  </div>
                </div>
                {signedA ? (
                  <span className="chip-primary text-[10px]">Signé</span>
                ) : (
                  <span className="text-[10px] text-slate-500">À signer</span>
                )}
              </div>

              <div className="relative">
                <AnimatePresence mode="wait">
                  {signedA ? (
                    <motion.div
                      key="signed"
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="h-[160px] rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex flex-col items-center justify-center gap-1.5"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 260 }}
                        className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-pop"
                      >
                        <Check className="w-6 h-6" strokeWidth={3} />
                      </motion.div>
                      <div className="font-semibold text-emerald-700 text-sm">
                        Signé — 22/04/2026 14:32
                      </div>
                      <div className="text-[10px] text-emerald-600/80 font-mono">
                        SHA · a7f3e9b2c4d1
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pad"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <SignaturePad onDrawn={setHasInkA} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Partie B */}
            <div className="card p-4 opacity-90">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-accent font-bold">
                    Partie B
                  </div>
                  <div className="font-semibold text-slate-900 text-sm">
                    Mehdi Trabelsi
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> En attente…
                </span>
              </div>
              <div className="h-[160px] rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="italic text-sm">En attente…</div>
                <div className="text-[10px]">Sera notifié après ta signature</div>
              </div>
            </div>
          </div>

          {/* Footer info */}
          <div className="mt-4 text-center text-[11px] text-slate-500">
            En signant, tu acceptes les CGU ·{" "}
            <button className="text-primary underline underline-offset-2 font-medium">
              voir les CGU
            </button>
          </div>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-sm px-4 py-2.5 rounded-full shadow-pop"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky bottom actions */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-xl pointer-events-auto">
          <div className="glass border-t border-white/60 px-4 pt-3 pb-3 safe-bottom">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="md"
                onClick={() => nav(-1)}
                disabled={signedA}
              >
                Modifier
              </Button>
              <Button
                variant="primary"
                size="lg"
                block
                onClick={sign}
                disabled={signedA}
                iconRight={
                  <motion.span
                    animate={signedA ? { x: 4 } : { x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    →
                  </motion.span>
                }
              >
                {signedA ? "Signé 🎉" : "Signer électroniquement"}
              </Button>
            </div>
            <div className="text-center text-[10px] text-slate-500 mt-1.5 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              Signature chiffrée & horodatée · valeur probante
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
