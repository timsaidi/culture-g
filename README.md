# Culture G (bêta)

Jeu de culture générale en PWA : chapitres > thèmes > leçons, chaque leçon finit par un quiz. Les points sont gagnés à vie et font monter de rang ; un thème terminé rejoint la collection.

- Aucune dépendance, aucun build : HTML, CSS et JavaScript simples.
- Contenu : `data/content.json`, généré par `tools/gen_content.py` (`python3 tools/gen_content.py data/content.json`).
- Progression : stockée dans le navigateur (localStorage).
- Après une mise à jour, changer `VERSION` dans `sw.js` pour rafraîchir le cache hors ligne.

Tester en local : `python3 -m http.server` dans ce dossier, puis ouvrir http://localhost:8000.
