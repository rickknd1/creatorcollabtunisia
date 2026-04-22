import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

type Props = {
  title?: string;
  back?: boolean;
  right?: ReactNode;
  transparent?: boolean;
  onBack?: () => void;
};

export default function TopBar({ title, back = true, right, transparent = false, onBack }: Props) {
  const nav = useNavigate();
  return (
    <div
      className={`sticky top-0 z-30 flex items-center justify-between px-4 py-3 ${
        transparent ? "bg-transparent" : "bg-white/85 backdrop-blur-xl border-b border-slate-100"
      }`}
    >
      <div className="flex items-center gap-2">
        {back && (
          <button
            onClick={() => (onBack ? onBack() : nav(-1))}
            className="w-10 h-10 rounded-full bg-white/80 border border-slate-200/60 flex items-center justify-center text-slate-700 active:scale-95 transition"
            aria-label="Retour"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {title && <h1 className="font-display font-bold text-lg text-slate-900 truncate">{title}</h1>}
      </div>
      <div className="flex items-center gap-2">{right}</div>
    </div>
  );
}
