# Workout-app

Home workout logboek voor vrienden: 3× per week (ma/wo/vr), 6 oefeningen met 4 niveaus, progressie, ploegoverzicht en wetenschappelijke onderbouwing. Geen login nodig.

Inloggen gaat met een naam en een pincode van 4 cijfers. Iedereen in de app ziet de ploeg, maar alleen jij kunt jouw sessies aanpassen.

## Opzetten
1. **Supabase**: project "Workout App" is al ingericht en `config.js` is al ingevuld.
2. Maak de repo **publiek** (Settings → General → Change visibility).
3. **GitHub Pages**: Settings → Pages → Deploy from branch → `main` / root.
   Let op: GitHub Pages op een privé-repo vraagt een betaald GitHub-abonnement. Maak de repo anders publiek.
4. Open de link op je iPhone in Safari → Deel → **Zet op beginscherm**.

## Bestanden
- `index.html`: de volledige app
- `config.js`: Supabase-gegevens
- `supabase.sql`: tabel + toegangsregels
- `manifest.json`, `icon-*.png`: app-icoon voor het beginscherm

## Onderdelen
- **OG home workout 101**: het basisprogramma (6 oefeningen, 4 niveaus).
- **Oefeningen**: 100 evidence-based basisoefeningen (`library.js`) over 6 domeinen, met varianten als niveaus, moeilijkheid in pepers (1–5), bewegende figuren, spieren en onderbouwing (A = groeistudie/RCT, B = EMG/biomechanisch onderzoek, C = biomechanische redenering).
- **Plannen**: programma op maat op basis van doel, dagen, tijd, materiaal, focus per domein, moeilijkheid en het volume dat je volgens je logboek al traint.
- **Muziek**: knoppen voor Spotify en Apple Music. Vul `SPOTIFY_CLIENT_ID` in `config.js` in om te tonen wat er speelt (Spotify-app met redirect URI `https://fjeans-design.github.io/workout-app/`).
- **10 programma's** (`templates.js`): Torso Turbo, Abs & Arms Avenue, Back on Track, Desk Detox, Leg Legacy, Total Body Titan, Core Club, HIIT & Run, Cardio Cruise, Rotator Rescue. Met keuze voor duur, pittigheid en materiaal, sessie A/B voor variatie, een tabblad Spiergroepen (2D-anatomie met origo en insertie, `anatomy.js`) en een tabblad Evidentie.
- **Favorieten**: hartjes op oefeningen geven gelijkaardige oefeningen en programma's met je favorieten.

## Workout buddies en meldingen
- **Buddies-tab**: feed met sessies, persoonlijke records en teamrecords, afgeleid uit de gedeelde sessies (met tijdstip vanaf nu). Uit te zetten in Instellingen.
- **Progressie**: tabellen voor de klassiekers (vandaag/week/maand/beste set/ooit), sets per spiergroep per week (6 weken) en team-highscores.
- **Pushmeldingen** (`sw.js` + Supabase edge function `push` in `supabase/functions/push`):
  - dagelijkse herinnering op gekozen dagen en uur, alleen als je die dag nog niet trainde (pg_cron, elk kwartier);
  - meldingen bij records of sessies van buddies (trigger op tabel `events`, gevuld via RPC `post_event` met pincode).
  - Op iPhone werken meldingen alleen als de app via Safari op het beginscherm staat (iOS 16.4+).
- VAPID-sleutels en de functiesleutel staan in de privétabel `app_secrets` (niet in deze repo).
