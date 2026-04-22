# AGENT BRIEF — CreatorCollab Tunisia

## Projet
Prototype **frontend pur** (pas de back-end) d'une plateforme tunisienne de collaboration
créative. L'utilisateur est étudiant, il présentera le prototype en classe sur PC et
mobile. Chaque page doit être **belle, fluide, responsive, crédible** — niveau pitch deck
interactif.

## Stack
- Vite + React 18 + TypeScript + Tailwind CSS v3
- React Router v7 (`react-router-dom`)
- Framer Motion (animations)
- `lucide-react` (icônes)
- `clsx` (classes conditionnelles)

## Identité visuelle
- **Primary** : indigo `#4F46E5` (Tailwind `bg-primary`, `text-primary`, `primary-600`, `primary-50`...)
- **Accent** : corail `#F75C5C` (`bg-accent`, `text-accent`, `accent-600`)
- **Surfaces** : `bg-surface-cream` (#FBF9F6), `bg-surface-pink` (#FCE7E4), `bg-surface-lavender` (#EEF0FF)
- **Typo** : `font-display` (Plus Jakarta Sans, titres), `font-sans` (Inter, body)
- **Formes** : `rounded-3xl` beaucoup, `shadow-card`, `shadow-pop`, `shadow-soft`
- **Gradients** : `bg-hero-gradient` (bleu), `bg-coral-gradient` (corail)
- **Utilitaires** : `.card`, `.chip-primary`, `.chip-accent`, `.btn-primary`, `.btn-accent`, `.btn-ghost`, `.btn-dark`, `.input-field`, `.glass`, `.safe-bottom`, `.bg-dotted`
- **Animations déjà définies** : `animate-fade-up`, `animate-fade-in`, `animate-scale-in`, `animate-shimmer`

## Shell & navigation
- **Écrans auth/splash** (Splash, Onboarding, Login, Signup) = PAS d'AppShell, pas de TabBar. Plein écran.
- **Écrans app** = entourer le contenu avec `<AppShell>{...}</AppShell>` qui centre dans une carte max-w-xl sur desktop et ajoute la TabBar en bas.
- **TabBar** déjà présente dans AppShell avec 5 onglets : Accueil, Découvrir, **Créer (+)**, Messages, Profil.
- **TopBar** : `<TopBar title="..." back right={...} />` pour headers avec retour.
- Quand tu mets du contenu qui peut scroller, ajoute `className="safe-bottom"` ou un padding-bottom de 96px sur le dernier enfant pour que la TabBar ne cache pas le contenu.

## Composants UI réutilisables (NE PAS MODIFIER)
- `<Logo size={48} light animated />` — logo handshake
- `<Avatar src={...} size={40} ring verified />` — avatar rond
- `<Button variant="primary|accent|ghost|dark|soft" size="sm|md|lg" icon={...} block />` — bouton
- `<TopBar title back right />` — header avec bouton retour
- `<TabBar />` — navigation basse (déjà dans AppShell)
- `<AppShell hideTabBar?>` — wrapper d'app
- `<ScoreRing value={94} size={140} color="#4F46E5" />` — cercle de score animé

## Données mock (`src/data/mockData.ts`)
- `creators[]`, `currentUser`
- `opportunities[]`
- `grants[]`
- `conversations[]` (avec `messages[]` dedans)
- `transactions[]`
- `notifications[]`
- `resources[]`
- `courseModules[]`
- `events[]`
- `projectTasks[]`
- `categories[]`
- `impactStats`

Types dans `src/types.ts`.

## Routes disponibles (App.tsx — ne pas modifier)
```
/                    Splash
/onboarding          Onboarding (3 slides)
/login /signup       Auth
/home                Accueil (feed)
/discover            Recherche + filtres
/match/:id           Détail "Chimie créative" 94%
/creator/:id         Profil créateur
/profile             Mon profil
/opportunities       Feed opportunités Creator-First
/opportunities/:id   Détail + candidature
/create              Menu du + (collab/opp/grant)
/create/collab       Wizard Smart Collab Builder
/contract/:id        Contrat + signature
/project/:id         Board Kanban + timeline
/messages            Liste conversations
/chat/:id            Vue chat
/wallet              Portefeuille (Total 1250 TND)
/payment/:id         Écran paiement (D17/Flouci)
/grants              Liste Creator Grants
/grants/:id          Détail + soumettre
/brand               Dashboard entreprise
/brand/spotlight     Talent Spotlight
/brand/impact        Dashboard RSE
/academy             Creator Academy
/academy/:id         Détail cours
/marketplace         Marketplace presets/templates
/events              Events IRL (Speed-Collab...)
/premium             Abonnement Premium
/notifications       Notifs
/settings            Paramètres
/certification       Badge Soutien Écosystème
/pitch               Slides pitch pour la présentation
```

## Règles absolues
1. **NE MODIFIE JAMAIS** : `src/components/ui/*`, `src/data/mockData.ts`, `src/types.ts`, `src/App.tsx`, `src/main.tsx`, `src/index.css`, `tailwind.config.js`, `package.json`, `index.html`.
2. N'écris QUE dans les fichiers listés dans ta mission.
3. Tu peux créer des sous-composants privés dans `src/pages/<NomPage>/` si utile.
4. Tout le texte UI en **français**. Touches de derja tunisien OK ("yeee", "mabrouk", "shoufni", "kifeche"...) en mode léger si ça rend naturel.
5. Responsive mobile-first : teste mental 375px width d'abord.
6. Animations courtes (< 600ms), easing `cubic-bezier(0.16, 1, 0.3, 1)`.
7. Accessibilité : `alt`, `aria-label`, contrastes suffisants.
8. Pas de `console.log` dans le code livré. Pas de TODO/FIXME.
9. **Objectif** : chaque page doit être ~200-500 lignes de TSX réalistes, pas un placeholder.
10. Quand un bouton fait une action (soumettre, candidater, signer...), utilise un simple `alert()` ou navigate vers la page suivante du flow. Pas besoin de vrais états persistants.

## Style du contenu (captures de référence)
- Les mockups montrent **des cards blanches arrondies sur fond crème/bleu**, avec **bandeaux bleus en haut**.
- Les écrans clés mettent en avant **"94%"** et **"1250 TND"** en gros chiffres.
- Illustrations de créateurs diverses (hijab, jeunes, barbus, etc.) → utiliser les avatars Dicebear des mockData.
- Icônes cohérentes, chips pour catégories, micro-dots pour status online.
- Humeur : chaleureuse, jeune, créative, pro tunisien.
