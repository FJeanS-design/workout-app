# Workout-app

Home workout logboek voor vrienden: 3× per week (ma/wo/vr), 6 oefeningen met 4 niveaus, progressie, ploegoverzicht en wetenschappelijke onderbouwing. Geen login nodig.

## Opzetten
1. **Supabase**: open de SQL Editor in je project en voer `supabase.sql` uit.
2. Vul in `config.js` je **Project URL** en **anon public key** in (Project Settings → API).
3. **GitHub Pages**: Settings → Pages → Deploy from branch → `main` / root.
   Let op: GitHub Pages op een privé-repo vraagt een betaald GitHub-abonnement. Maak de repo anders publiek.
4. Open de link op je iPhone in Safari → Deel → **Zet op beginscherm**.

## Bestanden
- `index.html`: de volledige app
- `config.js`: Supabase-gegevens
- `supabase.sql`: tabel + toegangsregels
- `manifest.json`, `icon-*.png`: app-icoon voor het beginscherm
