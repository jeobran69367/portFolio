# Portfolio (Next.js + Supabase)

Scaffold initial pour un portfolio professionnel utilisant Next.js (App Router), Tailwind CSS et Supabase.

Prérequis:
- Node 18+
- npm ou pnpm

Installation:
1. Copier `.env.local.example` vers `.env.local` et remplir les valeurs Supabase.
2. npm install
3. npm run dev

Déploiement:
- Vercel recommandé pour Next.js
- Créer un projet Supabase et importer `db/schema.sql`
 
Seed & données d'exemple:
- Copier `.env.local.example` en `.env.local` et remplir les clés Supabase (inclure SUPABASE_SERVICE_ROLE_KEY pour le seed).
- Importer `db/schema.sql` dans Supabase ou utiliser `npm run seed` pour insérer des données via l'API Supabase.

Prochaines étapes recommandées:
- Ajouter page Projets, composants Timeline et améliorer le design Tailwind.
- Configurer Actions pour CI et déploiement sur Vercel.
