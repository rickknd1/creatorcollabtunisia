import type { ReactNode } from "react";
import TabBar from "./TabBar";

type Props = {
  children: ReactNode;
  hideTabBar?: boolean;
  className?: string;
};

export default function AppShell({ children, hideTabBar = false, className = "" }: Props) {
  return (
    <div className={`min-h-screen w-full bg-surface-cream ${className}`}>
      <div className="mx-auto max-w-xl min-h-screen bg-white shadow-card md:rounded-3xl md:my-4 overflow-hidden relative">
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">{children}</div>
          {!hideTabBar && <div className="h-24" aria-hidden />}
        </div>
        {!hideTabBar && <TabBar />}
      </div>
    </div>
  );
}
