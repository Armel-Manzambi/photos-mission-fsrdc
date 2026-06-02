import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

export function AuthScreen() {
  const signIn = useAuth((s) => s.signIn);
  const loading = useAuth((s) => s.loading);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn(email, password);
    if (res.error) setError(res.error);
  }

  return (
    <div className="min-h-dvh grid place-items-center p-6 relative overflow-hidden">
      {/* Décor lumineux */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 20% 25%, hsl(var(--primary) / 0.10), transparent 70%), radial-gradient(ellipse 45% 35% at 85% 75%, hsl(var(--gold) / 0.10), transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-md animate-slide-up">
        {/* Carte avec bordure dorée subtile */}
        <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-gold/40 via-transparent via-50% to-primary/40">
          <div className="rounded-2xl bg-card p-10 shadow-2xl">
            {/* En-tête */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1 mb-4">
                <span className="h-1 w-7 rounded-full bg-blue-500" />
                <span className="h-1 w-7 rounded-full bg-yellow-400" />
                <span className="h-1 w-7 rounded-full bg-red-500" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-3">
                FSRDC · Direction du Numérique
              </p>
              <h1 className="font-display text-3xl font-medium tracking-tight mb-2">
                Photos-Mission
              </h1>
              <p className="text-sm text-muted-foreground">
                Banque institutionnelle d'images
              </p>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Adresse email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  placeholder="prenom.nom@fondsocial.cd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>

              {error && (
                <div className="rounded-md bg-destructive/10 border-l-4 border-destructive px-4 py-3 text-sm text-destructive animate-fade-in">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full gold-shine" size="lg" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground mt-8">
              Accès réservé au personnel autorisé du Fonds Social RDC.
            </p>
          </div>
        </div>

        {/* Signature */}
        <p className="text-center text-xs text-muted-foreground/70 mt-6">
          Conçu et développé par{" "}
          <span className="font-display font-medium text-muted-foreground">Armel Manzambi</span>{" "}
          · Chargé du Numérique, FSRDC
        </p>
      </div>
    </div>
  );
}
