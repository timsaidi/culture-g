# Culture G (bêta)

Jeu de culture générale en PWA : chapitres > thèmes > leçons, chaque leçon finit par un quiz. Les points sont gagnés à vie et font monter de rang ; un thème terminé rejoint la collection.

- Aucune dépendance, aucun build : HTML, CSS et JavaScript simples.
- Contenu : `data/content.json`, généré par `tools/gen_content.py` (`python3 tools/gen_content.py data/content.json`).
- Progression : stockée dans le navigateur (localStorage).
- Après une mise à jour, changer `VERSION` dans `sw.js` pour rafraîchir le cache hors ligne.

Tester en local : `python3 -m http.server` dans ce dossier, puis ouvrir http://localhost:8000.

## Le jeu : Les Gardiens de la Mémoire (`jeu/`)

Jeu de cartes tour par tour (premier jet, salle d'Histoire), en ligne à `/culture-g/jeu/`. Il lit la progression de l'app (`cg-state-v1`) sans jamais l'écrire ; sa sauvegarde est dans `cg-jeu-v1`.

- `jeu/cards.js` : cartes (une ou plusieurs par leçon d'Histoire, avec leur date), Héritages, ennemis.
- `jeu/game.js` : carte de la salle, combat, Frise, récompenses, liens avec les quiz.
- Leçon pas faite = Ébauche (plus faible) ; leçon réussie = carte complète ; sans-faute = carte dorée avec sa date visible.
