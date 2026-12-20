# Mission London 🇬🇧

Application (PWA) de notre city trip en famille à Londres, du 26 au 31 décembre 2026.

- **Accueil** : compte à rebours, puis étape en cours et prochaine réservation pendant le voyage
- **Programme** : les 6 jours, heure par heure, avec les trajets
- **Carte** : carte de Londres (OpenStreetMap) avec les lieux du programme et notre position (point bleu). Les zones déjà regardées restent disponibles hors connexion.
- **Capitaine** : les cartes du capitaine, stations à cocher, brevets et diplômes
- **Résas** : réservations, billets téléchargés, préparatifs
- **Infos** : urgences, restos et carnet gourmand, budget, transports, bingo

Fonctionne hors connexion une fois ouverte. Les cases cochées sont enregistrées sur chaque téléphone.

## Installer
- **iPhone** : ouvrir le lien dans Safari → Partager → « Sur l’écran d’accueil »
- **Android** : ouvrir le lien dans Chrome → ⋮ → « Installer l’application »

## Rappels
`rappels.ics` contient 21 rappels (la veille à 20h + 30 min avant chaque réservation), à ajouter à l’agenda depuis l’accueil de l’appli.
Après une modification de `js/data.js` : `node tools/build-ics.js`, puis changer `VERSION` dans `sw.js`.

Astuce de test : ajouter `?now=2026-12-27T11:10` à l’adresse pour simuler une heure (heure de Londres).
