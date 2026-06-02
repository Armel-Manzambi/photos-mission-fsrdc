import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { LibraryPage } from "@/pages/LibraryPage";
import { ReviewPage, ActivitiesPage, AccessPage, JournalPage, RulesPage } from "@/pages/stubs";
import { Loader2 } from "lucide-react";
import { ROLES } from "@/types";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, refetchOnWindowFocus: false },
  },
});

function RequireRole({ minRole, children }: { minRole: number; children: React.ReactNode }) {
  const hasRole = useAuth((s) => s.hasRole);
  if (!hasRole(minRole)) return <Navigate to="/library" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route
            index
            element={
              <RequireRole minRole={ROLES.CONTRIBUTEUR}>
                <DashboardPage />
              </RequireRole>
            }
          />
          <Route path="library" element={<LibraryPage />} />
          <Route
            path="review"
            element={
              <RequireRole minRole={ROLES.VALIDATEUR}>
                <ReviewPage />
              </RequireRole>
            }
          />
          <Route
            path="activities"
            element={
              <RequireRole minRole={ROLES.CONTRIBUTEUR}>
                <ActivitiesPage />
              </RequireRole>
            }
          />
          <Route
            path="access"
            element={
              <RequireRole minRole={ROLES.ADMIN}>
                <AccessPage />
              </RequireRole>
            }
          />
          <Route
            path="journal"
            element={
              <RequireRole minRole={ROLES.ADMIN}>
                <JournalPage />
              </RequireRole>
            }
          />
          <Route
            path="rules"
            element={
              <RequireRole minRole={ROLES.VALIDATEUR}>
                <RulesPage />
              </RequireRole>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export function App() {
  const init = useAuth((s) => s.init);
  const user = useAuth((s) => s.user);
  const role = useAuth((s) => s.role);
  const initialized = useAuth((s) => s.initialized);

  useEffect(() => {
    void init();
  }, [init]);

  if (!initialized) {
    return (
      <div className="min-h-dvh grid place-items-center gap-3 text-muted-foreground">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
        <p>Initialisation...</p>
      </div>
    );
  }

  // Pas connecté → écran d'auth
  if (!user) return <AuthScreen />;

  // Connecté mais pas de rôle attribué dans Photos-Mission
  if (!role) {
    return (
      <div className="min-h-dvh grid place-items-center p-6">
        <div className="max-w-md text-center space-y-4">
          <h2 className="font-display text-2xl font-medium">Accès en attente</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Votre compte est valide mais aucun rôle ne vous a encore été attribué pour
            Photos-Mission. Veuillez contacter l'administrateur de la Direction du Numérique.
          </p>
          <button
            onClick={() => useAuth.getState().signOut()}
            className="text-sm text-primary hover:underline"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AppRoutes />
    </QueryClientProvider>
  );
}
