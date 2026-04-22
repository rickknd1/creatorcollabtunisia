import { Home, Search, Plus, MessageCircle, User, LayoutDashboard, Sparkles, Award, BarChart3 } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useRole } from "../../utils/role";

const creatorTabs = [
  { to: "/home", icon: Home, label: "Accueil" },
  { to: "/discover", icon: Search, label: "Découvrir" },
  { to: "/create", icon: Plus, label: "Créer", big: true },
  { to: "/messages", icon: MessageCircle, label: "Messages" },
  { to: "/profile", icon: User, label: "Profil" },
];

const brandTabs = [
  { to: "/brand", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/brand/spotlight", icon: Sparkles, label: "Talents" },
  { to: "/grants", icon: Award, label: "Grants", big: true },
  { to: "/brand/impact", icon: BarChart3, label: "Impact" },
  { to: "/profile", icon: User, label: "Profil" },
];

export default function TabBar() {
  const [role] = useRole();
  const tabs = role === "brand" ? brandTabs : creatorTabs;
  const bigColor = role === "brand" ? "bg-primary" : "bg-accent";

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
                      ? `${bigColor} text-white shadow-pop -mt-6 w-14 h-14 flex-none`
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
