import { create } from "zustand";
import type { User } from "@supabase/supabase-js";
import { supabase, supabasePublic } from "@/lib/supabase";
import type { Profile, RoleCode } from "@/types";
import { ROLES } from "@/types";

interface AuthState {
  user: User | null;
  profile: Profile | null;
  role: RoleCode | null;
  loading: boolean;
  initialized: boolean;

  init: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  hasRole: (minLevel: number) => boolean;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  role: null,
  loading: false,
  initialized: false,

  async init() {
    set({ loading: true });
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      await loadUserData(session.user, set);
    }
    set({ loading: false, initialized: true });

    // Écouter les changements de session
    supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await loadUserData(session.user, set);
      } else {
        set({ user: null, profile: null, role: null });
      }
    });
  },

  async signIn(email, password) {
    set({ loading: true });
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      set({ loading: false });
      return { error: traduireErreurAuth(error.message) };
    }
    if (data.user) await loadUserData(data.user, set);
    set({ loading: false });
    return {};
  },

  async signOut() {
    await supabase.auth.signOut();
    set({ user: null, profile: null, role: null });
  },

  async refreshProfile() {
    const u = get().user;
    if (u) await loadUserData(u, set);
  },

  hasRole(minLevel: number) {
    const r = get().role;
    if (!r) return false;
    return ROLES[r] >= minLevel;
  },
}));

async function loadUserData(user: User, set: (s: Partial<AuthState>) => void) {
  // Charger en parallèle le profil (schéma public) et le rôle (schéma photos_mission)
  const [profileRes, roleRes] = await Promise.all([
    supabasePublic.from("profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("utilisateurs").select("role_code, actif").eq("user_id", user.id).maybeSingle(),
  ]);

  const profile = (profileRes.data ?? null) as Profile | null;
  const role = roleRes.data?.actif ? (roleRes.data.role_code as RoleCode) : null;
  set({ user, profile, role });
}

function traduireErreurAuth(message: string): string {
  if (message.includes("Invalid login")) return "Email ou mot de passe incorrect.";
  if (message.includes("Email not confirmed")) return "Votre compte n'est pas encore activé.";
  if (message.includes("rate limit")) return "Trop de tentatives. Réessayez dans quelques minutes.";
  return "Connexion impossible. Vérifiez vos identifiants.";
}
