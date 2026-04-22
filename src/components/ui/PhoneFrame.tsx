import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Mobile-first viewport. On desktop, centers content in a phone-like frame
 * so the presentation looks consistent on any device.
 */
export default function PhoneFrame({ children, className = "" }: Props) {
  return (
    <div className={`min-h-screen w-full ${className}`}>
      {/* Mobile: full width */}
      <div className="md:hidden min-h-screen">{children}</div>

      {/* Desktop: centered max-width column */}
      <div className="hidden md:flex min-h-screen items-start justify-center bg-slate-100 py-8">
        <div className="relative w-full max-w-[1200px]">
          {children}
        </div>
      </div>
    </div>
  );
}
