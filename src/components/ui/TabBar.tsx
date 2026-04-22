import { Home, Search, Plus, MessageCircle, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/home", icon: Home, label: "Accueil" },
  { to: "/discover", icon: Search, label: "Découvrir" },
  { to: "/create", icon: Plus, label: "Créer", big: true },
  { to: "/messages", icon: MessageCircle, label: "Messages" },
  { to: "/profile", icon: User, label: "Profil" },
];

export default function TabBar() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none"
      aria-label="Navigation principale"
    >
      <div className="mx-auto max-w-xl px-3 pb-3 pointer-events-auto">
        <div className="glass rounded-full shadow-pop flex items-center justify-between px-2 py-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <NavLink
                key={t.to}
                to={t.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center flex-1 py-1.5 rounded-full transition ${
                    t.big
                      ? "bg-accent text-white shadow-pop -mt-6 w-14 h-14 flex-none"
                      : isActive
                      ? "text-primary"
                      : "text-slate-500"
                  }`
                }
              >
                <Icon className={t.big ? "w-6 h-6" : "w-5 h-5"} />
                {!t.big && <span className="text-[10px] font-semibold mt-0.5">{t.label}</span>}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
