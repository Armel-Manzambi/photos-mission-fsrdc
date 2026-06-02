# Photos-Mission FSRDC — Version React

Banque institutionnelle de photos du Fonds Social de la République Démocratique du Congo, en cours de migration depuis HTML/JS vanilla vers React + Vite + Tailwind + shadcn/ui.

## Stack

- **Framework :** Vite + React 18 + TypeScript
- **UI :** Tailwind CSS + shadcn/ui (Radix primitives)
- **État serveur :** TanStack Query
- **État client :** Zustand
- **Routing :** React Router 6
- **Backend :** Supabase (projet `dlnstwpprqtxoxmfrokc`, schéma `photos_mission`)
- **Hébergement cible :** Vercel

## Démarrer en local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement (http://localhost:5173)
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

## Structure

```
src/
├── components/
│   ├── ui/           # Composants shadcn (Button, Input, Card, Label, Badge)
│   ├── layout/       # AppShell (sidebar + topbar)
│   └── auth/         # AuthScreen
├── hooks/
│   └── useAuth.ts    # Store Zustand pour user/profile/role
├── lib/
│   ├── supabase.ts   # Client Supabase
│   └── utils.ts      # cn, format dates, mot de passe temporaire
├── pages/
│   ├── DashboardPage.tsx
│   ├── LibraryPage.tsx
│   └── stubs.tsx     # Vues à migrer (Review, Activities, Access, Journal, Rules)
├── types/
│   └── index.ts      # Types métier (Photo, RoleCode, Statut, etc.)
├── App.tsx           # Router + logique d'auth
├── main.tsx          # Entry point
└── index.css         # Variables CSS du design institutionnel
```

## État de la migration

| Vue | État |
|---|---|
| Auth (connexion) | ✅ Implémenté |
| Layout (sidebar + topbar) | ✅ Implémenté |
| Tableau de bord | ✅ Métriques live depuis Supabase |
| Photothèque | ⏳ Stub (à porter) |
| Validation | ⏳ Stub (à porter) |
| Activités | ⏳ Stub (à porter) |
| Accréditations | ⏳ Stub (à porter) |
| Journal d'audit | ⏳ Stub (à porter) |
| Mode de gestion | ⏳ Stub (à porter) |

## Déploiement sur Vercel

```bash
# Première fois
npm install -g vercel
vercel login
vercel

# Déploiements suivants
vercel --prod
```

## Auteur

Conçu et développé par **Armel Manzambi** — Chargé du Numérique, FSRDC.
