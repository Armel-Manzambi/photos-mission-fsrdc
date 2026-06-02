import { useEffect, useState } from "react";
import { PageHeader } from "./PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import type { PhotoStatut } from "@/types";
import { Loader2 } from "lucide-react";

interface DashboardStats {
  total: number;
  en_attente: number;
  validees: number;
  publiees: number;
  externes: number;
  filigranees: number;
}

const METRICS: {
  key: keyof DashboardStats;
  label: string;
  hint: string;
  accent: "primary" | "gold" | "warning" | "success";
}[] = [
  { key: "total",       label: "Total photos",     hint: "dans la banque",    accent: "primary" },
  { key: "publiees",    label: "Publiées",          hint: "visibles à tous",   accent: "gold" },
  { key: "validees",    label: "Validées",          hint: "prêtes à publier",  accent: "success" },
  { key: "en_attente",  label: "En attente",        hint: "à valider",          accent: "warning" },
  { key: "externes",    label: "Diffusion externe", hint: "galeries partenaires", accent: "primary" },
  { key: "filigranees", label: "Filigranées",       hint: "logo apposé",       accent: "gold" },
];

const ACCENT_STYLES: Record<string, { bar: string; circle: string }> = {
  primary: {
    bar: "bg-gradient-to-b from-primary/80 to-primary",
    circle: "bg-primary/10",
  },
  gold: {
    bar: "bg-gradient-to-b from-gold/80 to-gold",
    circle: "bg-gold/10",
  },
  warning: {
    bar: "bg-amber-500",
    circle: "bg-amber-100 dark:bg-amber-500/15",
  },
  success: {
    bar: "bg-emerald-500",
    circle: "bg-emerald-100 dark:bg-emerald-500/15",
  },
};

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("photos")
        .select("statut, diffusion_externe, filigrane");

      if (error || !data) {
        setLoading(false);
        return;
      }

      const stats: DashboardStats = {
        total: data.length,
        en_attente: data.filter((p) => p.statut === ("EN_ATTENTE" as PhotoStatut)).length,
        validees: data.filter((p) => p.statut === ("VALIDEE" as PhotoStatut)).length,
        publiees: data.filter((p) => p.statut === ("PUBLIEE" as PhotoStatut)).length,
        externes: data.filter((p) => p.diffusion_externe).length,
        filigranees: data.filter((p) => p.filigrane).length,
      };
      setStats(stats);
      setLoading(false);
    })();
  }, []);

  return (
    <>
      <PageHeader
        title="Tableau de bord"
        subtitle="Pilotage de la collecte et du circuit de validation."
      />

      {loading ? (
        <div className="min-h-[40dvh] grid place-items-center text-muted-foreground gap-3">
          <Loader2 className="h-7 w-7 animate-spin text-primary" />
          <p>Chargement des indicateurs...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {METRICS.map((m, i) => {
            const accent = ACCENT_STYLES[m.accent];
            return (
              <Card
                key={m.key}
                className="relative overflow-hidden p-5 animate-slide-up"
                style={{ animationDelay: `${i * 50}ms`, animationFillMode: "backwards" }}
              >
                {/* Filet vertical de couleur */}
                <div className={cn("absolute left-0 top-5 bottom-5 w-[3px] rounded-r", accent.bar)} />
                {/* Cercle décoratif */}
                <div
                  className={cn(
                    "absolute -right-7 -top-7 w-20 h-20 rounded-full transition-transform duration-500",
                    accent.circle,
                  )}
                />
                <CardContent className="p-0 relative">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                    {m.label}
                  </p>
                  <p className="font-display text-4xl font-medium mt-2.5 tracking-tight">
                    {stats?.[m.key] ?? 0}
                  </p>
                  <p className="text-[12px] text-muted-foreground mt-1.5">{m.hint}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Note de migration */}
      <Card className="p-6 bg-gradient-to-br from-card to-muted/30">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-gold/15 grid place-items-center shrink-0">
            <span className="text-gold font-display text-xl">i</span>
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg font-medium mb-1">Migration React en cours</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Cette version React de Photos-Mission est une fondation pilote.
              Les vues Photothèque, Validation, Activités, Accréditations et Journal d'audit
              vont être portées progressivement dans les sessions suivantes.
              La version actuelle de Photos-Mission reste disponible sur{" "}
              <a
                href="https://photos.fondsocialrdc.org"
                className="text-primary hover:underline font-medium"
                target="_blank"
                rel="noreferrer"
              >
                photos.fondsocialrdc.org
              </a>.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}
