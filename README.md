# CreatorCollab Tunisia

Prototype frontend d'une plateforme tunisienne de collaboration créative entre créateurs de contenu.
Projet de présentation — pas de back-end, tout est mocké.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:5173

## Build production

```bash
npm run build
npm run preview
```

## Navigation principale (33 écrans)

| URL | Écran |
|---|---|
| `/` | Splash avec logo animé |
| `/onboarding` | 3 slides d'intro |
| `/login` / `/signup` | Auth (wizard + OTP) |
| `/home` | Accueil / feed |
| `/discover` | Recherche + filtres |
| `/match/:id` | **"Chimie Créative 94%"** — écran clé de la démo |
| `/creator/:id` | Profil créateur |
| `/profile` | Mon profil |
| `/opportunities` | Feed Creator-First |
| `/opportunities/:id` | Détail opportunité |
| `/create` | Menu "+" |
| `/create/collab` | Wizard Smart Collab (5 étapes) |
| `/contract/:id` | Contrat + signature électronique |
| `/project/:id` | Kanban + timeline |
| `/messages` / `/chat/:id` | Messagerie |
| `/wallet` | **"1 250 TND"** — portefeuille |
| `/payment/:id` | Paiement D17/Flouci |
| `/grants` / `/grants/:id` | Creator Grants |
| `/brand` | Dashboard entreprise |
| `/brand/spotlight` | Talent Spotlight (style Tinder) |
| `/brand/impact` | Impact RSE |
| `/academy` / `/academy/:id` | Creator Academy |
| `/marketplace` | Ressources créatives |
| `/events` | Speed-Collab, Creator Camp |
| `/premium` | Abonnement 9.99 TND/mois |
| `/certification` | Badge Soutien Écosystème |
| `/notifications` / `/settings` | Notifs & paramètres |
| `/pitch` | **Pitch deck 9 slides** — à projeter en classe (flèches ← →) |

## Tips présentation

- Commence par `/` (splash → onboarding → login → home)
- Démo "wow" : `/match/c1` (écran 94%), `/contract/c1` (signature), `/wallet` (1250 TND), `/pitch` (slides)
- Responsive : mobile et desktop. Sur desktop, l'app est centrée dans un cadre type phone.
- Navigation clavier sur `/pitch` : flèches gauche/droite

## Stack

- Vite 8 + React 18 + TypeScript
- Tailwind CSS 3
- React Router 7
- Framer Motion (animations)
- lucide-react (icônes)

## Structure

```
src/
├── App.tsx            # routes
├── main.tsx           # entry + BrowserRouter
├── index.css          # Tailwind + tokens
├── types.ts           # TS types
├── data/mockData.ts   # créateurs, opportunités, grants...
├── components/ui/     # Logo, Avatar, Button, TopBar, TabBar, AppShell, ScoreRing
└── pages/             # 33 écrans
```
