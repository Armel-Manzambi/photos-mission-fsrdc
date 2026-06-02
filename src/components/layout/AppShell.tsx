import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  Images,
  Inbox,
  Activity,
  Users,
  Clock,
  BookOpen,
  Sun,
  Moon,
  LogOut,
  ArrowLeftRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { ROLES } from "@/types";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  minRole: number;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/",            label: "Tableau de bord",  icon: LayoutGrid, minRole: ROLES.CONTRIBUTEUR },
  { to: "/library",     label: "Photothèque",      icon: Images,     minRole: ROLES.LECTEUR },
  { to: "/review",      label: "Validation",       icon: Inbox,      minRole: ROLES.VALIDATEUR },
  { to: "/activities",  label: "Activités",        icon: Activity,   minRole: ROLES.CONTRIBUTEUR },
  { to: "/access",      label: "Accréditations",   icon: Users,      minRole: ROLES.ADMIN },
  { to: "/journal",     label: "Journal d'audit",  icon: Clock,      minRole: ROLES.ADMIN },
  { to: "/rules",       label: "Mode de gestion",  icon: BookOpen,   minRole: ROLES.VALIDATEUR },
];

export function AppShell() {
  const { user, profile, role, hasRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("pm-theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("pm-theme", theme);
  }, [theme]);

  const initials = ((profile?.prenom?.[0] ?? "") + (profile?.nom?.[0] ?? "")).toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    "?";

  return (
    <div className="grid grid-cols-[270px_1fr] min-h-dvh">
      {/* Sidebar */}
      <aside className="bg-card border-r border-border flex flex-col p-4 sticky top-0 h-dvh overflow-y-auto relative">
        {/* Filet vertical doré (touche institutionnelle) */}
        <div
          aria-hidden
          className="absolute top-0 right-0 bottom-0 w-px pointer-events-none opacity-50"
          style={{
            background:
              "linear-gradient(180deg, transparent, hsl(var(--gold) / 0.3) 40%, hsl(var(--gold) / 0.3) 60%, transparent)",
          }}
        />

        {/* Brand */}
        <div className="px-3 pb-5 mb-2 border-b border-border/50">
          <div className="bg-background/40 border border-border/60 rounded-xl p-3 flex justify-center">
            <img
              src="/logo-fsrdc.jpg"
              alt="FSRDC"
              className="max-h-12 object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
        </div>

        <div className="px-3 pb-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center text-gold shadow-lg shadow-primary/20"
               style={{ background: "linear-gradient(140deg, hsl(var(--primary) / 0.9), hsl(var(--primary)))" }}>
            <Images className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display font-medium text-base leading-none">Photos-Mission</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground mt-1">
              Banque d'images
            </p>
          </div>
        </div>

        <p className="px-4 pt-4 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Navigation
        </p>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            if (!hasRole(item.minRole)) return null;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 [&_svg]:text-gold"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )
                }
              >
                <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.7} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Pied de sidebar */}
        <div className="mt-auto pt-4 space-y-3">
          <div className="bg-muted/40 border border-border/60 rounded-xl p-4 text-xs text-muted-foreground relative overflow-hidden">
            <div
              aria-hidden
              className="absolute left-0 top-3 bottom-3 w-0.5 rounded-r"
              style={{ background: "linear-gradient(hsl(var(--gold) / 0.8), hsl(var(--gold)))" }}
            />
            République démocratique du Congo
            <p className="text-foreground font-display font-medium text-sm my-1">Fonds Social</p>
            Gouvernance documentaire des images institutionnelles.
          </div>

          <p className="text-center text-[11px] text-muted-foreground/70 leading-relaxed">
            Conçu et développé par<br />
            <span className="font-display font-medium text-muted-foreground">Armel Manzambi</span>
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-border bg-card/75 backdrop-blur-xl px-9 py-5 flex items-center justify-between gap-4">
          <div id="topbar-title-slot" />
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="icon"
              asChild
              title="Retour au portail FSRDC"
            >
              <a href="https://portail.fondsocialrdc.org">
                <ArrowLeftRight className="h-[18px] w-[18px]" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              title="Basculer le thème"
            >
              {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </Button>

            <div className="flex items-center gap-2.5 pl-3 pr-1 py-1 border rounded-full bg-card">
              <div className="text-right">
                <p className="text-[13px] font-semibold leading-none">
                  {profile?.prenom || profile?.nom
                    ? `${profile?.prenom ?? ""} ${profile?.nom ?? ""}`.trim()
                    : user?.email}
                </p>
                <p className="text-[11px] text-muted-foreground">{role}</p>
              </div>
              <div
                className="w-[34px] h-[34px] rounded-full grid place-items-center text-white font-semibold text-[13px] shadow-inner"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.7) 55%, hsl(var(--gold) / 0.85))",
                }}
              >
                {initials}
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={async () => { await signOut(); navigate("/"); }}
              title="Déconnexion"
            >
              <LogOut className="h-[18px] w-[18px]" />
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-9 max-w-[1320px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
