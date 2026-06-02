/** Rôles de l'application (avec leur seuil de permission) */
export const ROLES = {
  ADMIN: 100,
  VALIDATEUR: 80,
  CONTRIBUTEUR: 40,
  LECTEUR: 20,
} as const;

export type RoleCode = keyof typeof ROLES;

/** Statuts d'une photo dans le workflow */
export type PhotoStatut =
  | "BROUILLON"
  | "SYNC_ATTENTE"
  | "EN_ATTENTE"
  | "REJETEE"
  | "VALIDEE"
  | "PUBLIEE"
  | "ARCHIVEE";

export interface Profile {
  user_id: string;
  email: string;
  nom: string | null;
  prenom: string | null;
  fonction: string | null;
}

export interface Utilisateur {
  user_id: string;
  role_code: RoleCode;
  actif: boolean;
  cree_par: string | null;
  cree_le: string;
}

export interface Photo {
  id: string;
  titre: string | null;
  legende: string | null;
  nom_original: string;
  storage_path: string;
  thumbnail_path: string | null;
  taille_octets: number;
  statut: PhotoStatut;
  diffusion_externe: boolean;
  filigrane: boolean;
  activite_id: string | null;
  province: string | null;
  uploade_par: string;
  upload_le: string;
  valide_par: string | null;
  valide_le: string | null;
}

export interface Activite {
  id: string;
  titre: string;
  type_activite: string | null;
  date_activite: string | null;
  province: string | null;
  projet: string | null;
  statut: string | null;
}

export interface Stats {
  total: number;
  en_attente: number;
  validees: number;
  publiees: number;
  externes: number;
}

/** Métadonnées des statuts pour l'affichage */
export const STATUTS_META: Record<PhotoStatut, { label: string; variant: string }> = {
  BROUILLON:     { label: "Brouillon",     variant: "neutral" },
  SYNC_ATTENTE:  { label: "En sync",       variant: "neutral" },
  EN_ATTENTE:    { label: "À valider",     variant: "warning" },
  REJETEE:       { label: "Rejetée",       variant: "destructive" },
  VALIDEE:       { label: "Validée",       variant: "success" },
  PUBLIEE:       { label: "Publiée",       variant: "info" },
  ARCHIVEE:      { label: "Archivée",      variant: "neutral" },
};

export const ROLES_META: Record<RoleCode, { label: string; description: string }> = {
  ADMIN:        { label: "Administrateur", description: "Accès complet et gestion des utilisateurs" },
  VALIDATEUR:   { label: "Validateur",     description: "Valide, publie et gère les images" },
  CONTRIBUTEUR: { label: "Contributeur",   description: "Dépose et propose des images" },
  LECTEUR:      { label: "Lecteur",        description: "Consulte la photothèque uniquement" },
};
