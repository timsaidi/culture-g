'use strict';
/* Cartes du jeu. Les cartes d'Histoire viennent des leçons de l'app (champ l = id de la leçon) :
   leçon pas faite = Ébauche (plus faible), leçon réussie = carte complète, sans-faute = carte dorée (25 % plus forte). Aucune date n'est affichée en main : elle se révèle sur la Frise.
   y = clé de tri chronologique (années, négatives avant J.-C. ; décimales = mois), d = date affichée.
   y null = carte « hors du temps » : elle ne compte pas dans la Frise et ne la casse pas.
   Effets : dmg (dégâts), hits (nombre de coups), aoe (tous les ennemis), block (armure), draw (pioche),
   ink (Encre tout de suite), nextInk (Encre au prochain tour), weak (Affaibli), vuln (Ébranlé), elan (Élan),
   heal (soin), self (PV perdus), cb {min, dmg} (bonus si la chaîne atteint min). */

const CARDS = [
  // ---- Cartes de base (domaine public) ----
  { id: 'plume', n: 'Plume', t: 'Outil', em: '🪶', c: 1, r: 'base', e: { dmg: 6 } },
  { id: 'reliure', n: 'Reliure', t: 'Outil', em: '📕', c: 1, r: 'base', e: { block: 5 } },
  { id: 'index', n: 'Index', t: 'Outil', em: '🔖', c: 1, r: 'base', e: { dmg: 4, vuln: 1 } },
  { id: 'palimpseste', n: 'Palimpseste', t: 'Outil', em: '📜', c: 1, r: 'c', e: { dmg: 9 } },
  { id: 'errata', n: 'Errata', t: 'Outil', em: '✏️', c: 0, r: 'c', e: { block: 4 } },
  { id: 'lecture', n: 'Lecture rapide', t: 'Outil', em: '👓', c: 1, r: 'c', e: { draw: 2 } },
  { id: 'citation', n: 'Citation', t: 'Outil', em: '❝', c: 0, r: 'c', e: { dmg: 4 } },
  { id: 'commentaire', n: 'Commentaire', t: 'Outil', em: '🗒️', c: 2, r: 'c', e: { dmg: 10, block: 6 } },
  { id: 'renvoi', n: 'Renvoi', t: 'Outil', em: '↪️', c: 1, r: 'c', e: { dmg: 5, aoe: 1 } },
  { id: 'glose', n: 'Glose', t: 'Outil', em: '🖋️', c: 1, r: 'c', e: { weak: 2, block: 4 } },
  { id: 'encrefraiche', n: 'Encre fraîche', t: 'Outil', em: '🫙', c: 0, r: 'r', x: 1, e: { ink: 1, draw: 1 } },
  { id: 'rature', n: 'Rature', t: 'Malédiction', em: '✖️', c: -1, r: 'curse', e: {}, txt: 'Injouable. Prend une place dans ta main. Disparaît après le combat.' },

  // ---- Histoire : l'Égypte antique ----
  { id: 'unif', l: 'eg-1', y: -3100, d: 'vers 3100 av. J.-C.', n: 'Unification des Deux Terres', t: 'Événement', em: '👑', c: 1, r: 'c', e: { block: 7 } },
  { id: 'cleopatre', l: 'eg-1', y: -30, d: '30 av. J.-C. (mort)', n: 'Cléopâtre VII', t: 'Personnage', em: '🐍', c: 1, r: 'c', e: { dmg: 5, weak: 1 } },
  { id: 'kheops', l: 'eg-2', y: -2560, d: 'vers 2560 av. J.-C.', n: 'Pyramide de Khéops', t: 'Œuvre', em: '🔺', c: 2, r: 'c', e: { block: 15 } },
  { id: 'toutankhamon', l: 'eg-2', y: 1922, d: '1922 (découverte)', n: 'Tombe de Toutânkhamon', t: 'Lieu', em: '⚱️', c: 1, r: 'r', x: 1, e: { draw: 1, heal: 4 } },
  { id: 'pesee', l: 'eg-3', y: null, n: 'Pesée du cœur', t: 'Idée', em: '⚖️', c: 1, r: 'c', e: { dmg: 3, vuln: 2 } },
  { id: 'akhenaton', l: 'eg-3', y: -1350, d: 'vers 1350 av. J.-C.', n: 'Akhenaton', t: 'Personnage', em: '☀️', c: 1, r: 'r', e: { elan: 1, draw: 1 } },
  { id: 'rosette', l: 'eg-4', y: 1799, d: '1799', n: 'Pierre de Rosette', t: 'Objet', em: '🪨', c: 0, r: 'r', e: { draw: 1, nextInk: 1 } },
  { id: 'champollion', l: 'eg-4', y: 1822, d: '1822', n: 'Champollion', t: 'Personnage', em: '𓂀', c: 1, r: 'c', e: { dmg: 6, cb: { min: 3, dmg: 8 } } },

  // ---- La Grèce antique ----
  { id: 'jo', l: 'gre-1', y: -776, d: '776 av. J.-C.', n: 'Premiers Jeux olympiques', t: 'Événement', em: '🏅', c: 1, r: 'c', e: { elan: 1, block: 3 } },
  { id: 'massalia', l: 'gre-1', y: -600, d: 'vers 600 av. J.-C.', n: 'Fondation de Massalia', t: 'Lieu', em: '⚓', c: 1, r: 'c', e: { block: 4, draw: 1 } },
  { id: 'clisthene', l: 'gre-2', y: -508, d: '508-507 av. J.-C.', n: 'Clisthène', t: 'Personnage', em: '🗳️', c: 1, r: 'c', e: { draw: 2 } },
  { id: 'parthenon', l: 'gre-2', y: -447, d: '447-432 av. J.-C.', n: 'Parthénon', t: 'Œuvre', em: '🏛️', c: 2, r: 'r', e: { block: 12, elan: 1 } },
  { id: 'marathon', l: 'gre-3', y: -490, d: '490 av. J.-C.', n: 'Marathon', t: 'Événement', em: '🏃', c: 1, r: 'c', e: { dmg: 9 } },
  { id: 'thermopyles', l: 'gre-3', y: -480, d: '480 av. J.-C.', n: 'Thermopyles', t: 'Événement', em: '🛡️', c: 2, r: 'c', e: { block: 17 } },
  { id: 'socrate', l: 'gre-4', y: -399, d: '399 av. J.-C. (mort)', n: 'Socrate', t: 'Personnage', em: '🍵', c: 1, r: 'c', e: { weak: 2, draw: 1 } },
  { id: 'alexandre', l: 'gre-4', y: -331, d: '331 av. J.-C. (Alexandrie)', n: 'Alexandre le Grand', t: 'Personnage', em: '🐎', c: 2, r: 'r', e: { dmg: 7, hits: 2 } },

  // ---- La Rome antique ----
  { id: 'fondrome', l: 'rome-1', y: -753, d: '753 av. J.-C. (légende)', n: 'Fondation de Rome', t: 'Événement', em: '🐺', c: 1, r: 'c', e: { block: 5, draw: 1 } },
  { id: 'republique', l: 'rome-1', y: -509, d: '509 av. J.-C.', n: 'République romaine', t: 'Idée', em: '🏺', c: 0, r: 'r', x: 1, e: { ink: 1 } },
  { id: 'hannibal', l: 'rome-2', y: -218, d: '218 av. J.-C.', n: 'Hannibal franchit les Alpes', t: 'Événement', em: '🐘', c: 2, r: 'r', e: { dmg: 5, hits: 3 } },
  { id: 'carthage', l: 'rome-2', y: -146, d: '146 av. J.-C.', n: 'Destruction de Carthage', t: 'Événement', em: '🔥', c: 2, r: 'c', e: { dmg: 17 } },
  { id: 'alesia', l: 'rome-3', y: -52, d: '52 av. J.-C.', n: 'Alésia', t: 'Événement', em: '⚔️', c: 1, r: 'c', e: { dmg: 6, vuln: 1 } },
  { id: 'rubicon', l: 'rome-3', y: -49, d: '49 av. J.-C.', n: 'Rubicon', t: 'Événement', em: '🎲', c: 1, r: 'r', e: { dmg: 7, draw: 1 } },
  { id: 'auguste', l: 'rome-3', y: -27, d: '27 av. J.-C.', n: 'Auguste', t: 'Personnage', em: '🦅', c: 2, r: 'r', e: { block: 10, elan: 1 } },
  { id: 'colisee', l: 'rome-4', y: 80, d: '80', n: 'Colisée', t: 'Œuvre', em: '🏟️', c: 1, r: 'c', e: { dmg: 4, aoe: 1 } },
  { id: 'trajan', l: 'rome-4', y: 117, d: '117', n: 'Apogée sous Trajan', t: 'Événement', em: '🗺️', c: 1, r: 'c', e: { block: 9 } },
  { id: 'chuterome', l: 'rome-4', y: 476, d: '476', n: 'Chute de Rome', t: 'Événement', em: '🏚️', c: 1, r: 'c', e: { vuln: 2, aoe: 1 } },

  // ---- Le Moyen Âge ----
  { id: 'clovis', l: 'ma-1', y: 496, d: 'vers 496', n: 'Baptême de Clovis', t: 'Événement', em: '⛪', c: 1, r: 'c', e: { dmg: 7 } },
  { id: 'poitiers', l: 'ma-1', y: 732, d: '732', n: 'Charles Martel à Poitiers', t: 'Événement', em: '🔨', c: 1, r: 'c', e: { block: 6, weak: 1 } },
  { id: 'charlemagne', l: 'ma-1', y: 800.98, d: '25 décembre 800', n: 'Charlemagne empereur', t: 'Personnage', em: '👑', c: 2, r: 'r', e: { dmg: 10, block: 8 } },
  { id: 'chateau', l: 'ma-2', y: 1000, d: "vers l'an mil", n: 'Château fort', t: 'Lieu', em: '🏰', c: 1, r: 'c', e: { block: 9 } },
  { id: 'adoubement', l: 'ma-2', y: null, n: 'Adoubement', t: 'Idée', em: '🗡️', c: 1, r: 'c', e: { elan: 1, block: 4 } },
  { id: 'clermont', l: 'ma-3', y: 1095, d: '1095', n: 'Appel de Clermont', t: 'Événement', em: '📯', c: 1, r: 'r', x: 1, e: { elan: 2 } },
  { id: 'jerusalem', l: 'ma-3', y: 1099, d: '1099', n: 'Prise de Jérusalem', t: 'Événement', em: '✝️', c: 2, r: 'c', e: { dmg: 14, vuln: 1 } },
  { id: 'saladin', l: 'ma-3', y: 1187, d: '1187', n: 'Saladin', t: 'Personnage', em: '🌙', c: 1, r: 'c', e: { dmg: 6, block: 4 } },
  { id: 'notredame', l: 'ma-4', y: 1163, d: '1163', n: 'Notre-Dame de Paris', t: 'Œuvre', em: '⛪', c: 2, r: 'c', e: { block: 18 } },
  { id: 'peste', l: 'ma-4', y: 1347, d: '1347', n: 'Peste noire', t: 'Événement', em: '🐀', c: 1, r: 'r', x: 1, e: { weak: 2, vuln: 2, aoe: 1 } },
  { id: 'jeanne', l: 'ma-4', y: 1429, d: '1429', n: "Jeanne d'Arc à Orléans", t: 'Personnage', em: '🚩', c: 1, r: 'r', e: { dmg: 6, cb: { min: 2, dmg: 6 } } },

  // ---- Renaissance et grandes découvertes ----
  { id: 'gutenberg', l: 'ren-1', y: 1450, d: 'vers 1450', n: 'Imprimerie de Gutenberg', t: 'Invention', em: '🖨️', c: 1, r: 'r', x: 1, e: { draw: 3 } },
  { id: 'bible', l: 'ren-1', y: 1455, d: 'vers 1455', n: 'Bible de Gutenberg', t: 'Œuvre', em: '📖', c: 0, r: 'c', e: { block: 3, draw: 1 } },
  { id: 'colomb', l: 'ren-2', y: 1492.78, d: '12 octobre 1492', n: 'Christophe Colomb', t: 'Personnage', em: '⛵', c: 1, r: 'c', e: { dmg: 5, draw: 1 } },
  { id: 'dias', l: 'ren-3', y: 1488, d: '1488', n: 'Cap de Bonne-Espérance', t: 'Lieu', em: '🧭', c: 1, r: 'c', e: { dmg: 4, block: 4 } },
  { id: 'tordesillas', l: 'ren-3', y: 1494, d: '1494', n: 'Traité de Tordesillas', t: 'Événement', em: '📜', c: 1, r: 'c', e: { weak: 2, block: 4 } },
  { id: 'elcano', l: 'ren-3', y: 1522, d: '1522', n: 'Premier tour du monde', t: 'Événement', em: '🌍', c: 2, r: 'r', e: { dmg: 4, hits: 4 } },
  { id: 'cortes', l: 'ren-4', y: 1521, d: '1521', n: 'Cortés prend Tenochtitlan', t: 'Événement', em: '🗡️', c: 2, r: 'c', e: { dmg: 15 } },
  { id: 'pizarro', l: 'ren-4', y: 1532, d: '1532', n: 'Pizarro chez les Incas', t: 'Événement', em: '🏔️', c: 1, r: 'c', e: { dmg: 6, vuln: 1 } },
  { id: 'valladolid', l: 'ren-4', y: 1550, d: '1550', n: 'Controverse de Valladolid', t: 'Idée', em: '🕊️', c: 1, r: 'r', e: { weak: 1, aoe: 1, heal: 3 } },
  { id: 'marignan', l: 'ren-5', y: 1515, d: '1515', n: 'Marignan', t: 'Événement', em: '⚔️', c: 1, r: 'c', e: { dmg: 9 } },
  { id: 'luther', l: 'ren-5', y: 1517, d: '1517', n: '95 thèses de Luther', t: 'Idée', em: '📌', c: 1, r: 'c', e: { vuln: 2, draw: 1 } },
  { id: 'vinci', l: 'ren-5', y: 1519, d: '1519 (mort à Amboise)', n: 'Léonard de Vinci', t: 'Personnage', em: '🎨', c: 2, r: 'r', e: { draw: 2, nextInk: 1 } },

  // ---- La Révolution française ----
  { id: 'notables', l: 'rev-1', y: 1787, d: '1787', n: 'Assemblée des notables', t: 'Événement', em: '🎩', c: 1, r: 'c', e: { block: 5, draw: 1 } },
  { id: 'tuiles', l: 'rev-1', y: 1788.43, d: '7 juin 1788', n: 'Journée des Tuiles', t: 'Événement', em: '🧱', c: 1, r: 'c', e: { dmg: 3, hits: 2 } },
  { id: 'sieyes', l: 'rev-1', y: 1789.05, d: 'janvier 1789', n: '« Qu\'est-ce que le tiers état ? »', t: 'Œuvre', em: '📰', c: 0, r: 'c', e: { dmg: 3, draw: 1 } },
  { id: 'jeudepaume', l: 'rev-2', y: 1789.47, d: '20 juin 1789', n: 'Serment du Jeu de paume', t: 'Événement', em: '✋', c: 1, r: 'c', e: { block: 8 } },
  { id: 'bastille', l: 'rev-2', y: 1789.54, d: '14 juillet 1789', n: 'Prise de la Bastille', t: 'Événement', em: '🏯', c: 2, r: 'r', e: { dmg: 16 } },
  { id: 'ddhc', l: 'rev-2', y: 1789.65, d: '26 août 1789', n: "Déclaration des droits de l'homme", t: 'Idée', em: '⚖️', c: 1, r: 'r', e: { block: 4, heal: 4 } },
  { id: 'varennes', l: 'rev-3', y: 1791.47, d: 'juin 1791', n: 'Fuite à Varennes', t: 'Événement', em: '🐴', c: 0, r: 'c', x: 1, e: { vuln: 2 } },
  { id: 'abolition', l: 'rev-3', y: 1792.72, d: '21 septembre 1792', n: 'Abolition de la royauté', t: 'Événement', em: '🇫🇷', c: 1, r: 'c', e: { elan: 1, dmg: 4 } },
  { id: 'louis16', l: 'rev-4', y: 1793.06, d: '21 janvier 1793', n: 'Exécution de Louis XVI', t: 'Événement', em: '🪓', c: 1, r: 'r', x: 1, e: { dmg: 11 } },
  { id: 'suspects', l: 'rev-4', y: 1793.71, d: '17 septembre 1793', n: 'Loi des suspects', t: 'Événement', em: '🔍', c: 1, r: 'c', e: { weak: 1, vuln: 1, aoe: 1 } },
  { id: 'thermidor', l: 'rev-4', y: 1794.57, d: 'juillet 1794 (9 thermidor)', n: 'Chute de Robespierre', t: 'Événement', em: '🗝️', c: 1, r: 'c', e: { block: 7, heal: 3 } },

  // ---- Napoléon et l'Empire ----
  { id: 'toulon', l: 'nap-1', y: 1793.9, d: '1793', n: 'Siège de Toulon', t: 'Événement', em: '💣', c: 1, r: 'c', e: { dmg: 7 } },
  { id: 'arcole', l: 'nap-1', y: 1796.88, d: '1796', n: "Pont d'Arcole", t: 'Événement', em: '🌉', c: 1, r: 'c', e: { elan: 1, dmg: 5 } },
  { id: 'brumaire', l: 'nap-1', y: 1799.86, d: '9 novembre 1799', n: '18 Brumaire', t: 'Événement', em: '🎖️', c: 1, r: 'r', x: 1, e: { ink: 2 } },
  { id: 'louisiane', l: 'nap-2', y: 1803, d: '1803', n: 'Vente de la Louisiane', t: 'Événement', em: '💰', c: 0, r: 'c', e: { ink: 1, self: 3 } },
  { id: 'codecivil', l: 'nap-2', y: 1804.22, d: '1804', n: 'Code civil', t: 'Œuvre', em: '📘', c: 1, r: 'c', e: { block: 6, draw: 1 } },
  { id: 'sacre', l: 'nap-3', y: 1804.92, d: '2 décembre 1804', n: 'Sacre de Napoléon', t: 'Événement', em: '👑', c: 2, r: 'r', e: { elan: 2, block: 6 } },
  { id: 'trafalgar', l: 'nap-3', y: 1805.8, d: '21 octobre 1805', n: 'Trafalgar', t: 'Événement', em: '🌊', c: 1, r: 'c', e: { block: 11, self: 3 } },
  { id: 'austerlitz', l: 'nap-3', y: 1805.92, d: '2 décembre 1805', n: 'Austerlitz', t: 'Événement', em: '☀️', c: 2, r: 'r', e: { dmg: 20 } },
  { id: 'blocus', l: 'nap-3', y: 1806.9, d: '1806', n: 'Blocus continental', t: 'Événement', em: '🚫', c: 1, r: 'c', e: { weak: 3 } },
  { id: 'berezina', l: 'nap-4', y: 1812.9, d: 'novembre 1812', n: 'Bérézina', t: 'Événement', em: '❄️', c: 1, r: 'c', e: { block: 13, self: 2 } },
  { id: 'elbe', l: 'nap-4', y: 1814.3, d: '1814', n: "Exil à l'île d'Elbe", t: 'Lieu', em: '🏝️', c: 1, r: 'c', x: 1, e: { heal: 6 } },
  { id: 'waterloo', l: 'nap-4', y: 1815.46, d: '18 juin 1815', n: 'Waterloo', t: 'Événement', em: '🏳️', c: 1, r: 'r', x: 1, e: { dmg: 18, self: 4 } },

  // ---- La révolution industrielle ----
  { id: 'newcomen', l: 'rin-1', y: 1712, d: '1712', n: 'Machine de Newcomen', t: 'Invention', em: '⚙️', c: 1, r: 'c', e: { block: 4, nextInk: 1 } },
  { id: 'jenny', l: 'rin-1', y: 1765, d: 'vers 1765', n: 'Spinning jenny', t: 'Invention', em: '🧵', c: 0, r: 'c', e: { dmg: 4 } },
  { id: 'watt', l: 'rin-1', y: 1769, d: 'à partir de 1769', n: 'Machine de James Watt', t: 'Invention', em: '🚂', c: 1, r: 'r', e: { nextInk: 2 } },
  { id: 'rocket', l: 'rin-2', y: 1829, d: '1829', n: 'Rocket des Stephenson', t: 'Invention', em: '🚂', c: 1, r: 'c', e: { dmg: 5, hits: 2 } },
  { id: 'bessemer', l: 'rin-2', y: 1856, d: '1856', n: 'Procédé Bessemer', t: 'Invention', em: '🔩', c: 1, r: 'c', e: { block: 10 } },
  { id: 'eiffel', l: 'rin-2', y: 1889, d: '1889', n: 'Tour Eiffel', t: 'Œuvre', em: '🗼', c: 2, r: 'r', e: { block: 12, dmg: 6 } },
  { id: 'luddites', l: 'rin-3', y: 1811, d: '1811-1816', n: 'Luddites', t: 'Événement', em: '🔨', c: 0, r: 'c', x: 1, e: { dmg: 6 } },
  { id: 'greve', l: 'rin-3', y: 1864, d: '1864', n: 'Droit de grève', t: 'Idée', em: '✊', c: 1, r: 'c', e: { weak: 2, block: 3 } },
  { id: 'syndicats', l: 'rin-3', y: 1884, d: '1884', n: 'Loi Waldeck-Rousseau', t: 'Idée', em: '🤝', c: 1, r: 'c', e: { block: 5, elan: 1 } },
  { id: 'telephone', l: 'rin-4', y: 1876, d: '1876', n: 'Téléphone de Bell', t: 'Invention', em: '☎️', c: 1, r: 'c', e: { draw: 2 } },
  { id: 'ampoule', l: 'rin-4', y: 1879, d: '1879', n: "Ampoule d'Edison", t: 'Invention', em: '💡', c: 1, r: 'c', e: { draw: 1, nextInk: 1 } },
  { id: 'benz', l: 'rin-4', y: 1886, d: '1886', n: 'Automobile de Benz', t: 'Invention', em: '🚗', c: 1, r: 'c', e: { dmg: 8 } },
  { id: 'fordt', l: 'rin-4', y: 1908, d: '1908', n: 'Ford T', t: 'Invention', em: '🚙', c: 2, r: 'r', e: { dmg: 6, hits: 3 } },
];

/* Héritages : une couronne (toutes les leçons d'un thème en sans-faute) donne un pouvoir permanent. */
const HERITAGES = {
  'egypte': { n: 'Don du Nil', em: '🏺', txt: '+8 PV maximum.' },
  'grece-antique': { n: 'Agora', em: '🏛️', txt: 'Ta première carte de chaque combat coûte 0.' },
  'rome': { n: 'Pax romana', em: '🦅', txt: 'Commence chaque combat avec 6 armure.' },
  'moyen-age': { n: 'Chevalerie', em: '🗡️', txt: 'Commence chaque combat avec 1 Élan.' },
  'renaissance-decouvertes': { n: 'Imprimerie', em: '🖨️', txt: 'Pioche 2 cartes de plus au premier tour.' },
  'revolution': { n: 'Levée en masse', em: '🇫🇷', txt: 'Soigne 4 PV après chaque combat gagné.' },
  'napoleon': { n: 'Grande Armée', em: '🎖️', txt: 'Ta première attaque de chaque combat fait 6 dégâts de plus.' },
  'revolution-industrielle': { n: 'Vapeur', em: '🚂', txt: '+1 Encre au premier tour de chaque combat.' },
};

/* Ennemis : créatures de l'Oubli. Intentions : a = attaque (n, h coups), b = armure, s = Élan,
   w = Affaibli sur toi, v = Ébranlé sur toi, k = ajoute des Ratures, inv = inverse la Frise, cap = bride la Frise. */
const ENEMIES = {
  rongeur: { n: 'Rongeur de parchemin', hp: [26, 31], col: '#5a4a3a', pat: 'rand',
    moves: [{ a: 6 }, { a: 3, h: 2 }, { b: 5, a: 3 }] },
  tache: { n: "Tache d'encre", hp: [38, 42], col: '#1d2a44', pat: 'cycle',
    moves: [{ k: 1, a: 4 }, { a: 9 }, { b: 8 }] },
  brouillard: { n: "Brouillard d'oubli", hp: [34, 38], col: '#6b7280', pat: 'cycle',
    moves: [{ w: 2, a: 4 }, { a: 8 }, { a: 8 }] },
  ver: { n: 'Ver de bibliothèque', hp: [15, 18], col: '#7a5c2e', pat: 'rand',
    moves: [{ a: 4 }, { a: 5 }, { s: 1 }] },
  copiste: { n: 'Copiste fou', hp: [42, 46], col: '#4a2f45', pat: 'cycle',
    moves: [{ a: 5, h: 2 }, { s: 2 }, { a: 11 }] },
  pilleur: { n: 'Pilleur de tombes', hp: [40, 44], col: '#3f3a2a', pat: 'cycle',
    moves: [{ a: 7, v: 1 }, { b: 6, a: 5 }, { a: 12 }] },
  // élites
  revisionniste: { n: 'Le Révisionniste', hp: [76, 80], col: '#6e1f1f', pat: 'cycle', elite: 1,
    moves: [{ cap: 1, a: 6 }, { a: 14 }, { a: 6, h: 2, b: 6 }] },
  gardien: { n: "Gardien d'archives corrompu", hp: [88, 92], col: '#2d3b2d', pat: 'cycle', elite: 1,
    moves: [{ b: 12, s: 1 }, { a: 7, v: 2 }, { a: 18 }] },
  // boss
  anachronisme: { n: "L'Anachronisme", hp: [150, 150], col: '#3a1d4a', pat: 'cycle', boss: 1,
    moves: [{ a: 8, h: 2 }, { inv: 1, b: 15 }, { a: 22 }, { s: 3, k: 2 }],
    moves9: [{ a: 8, h: 2, inv: 1 }, { inv: 1, b: 18 }, { a: 24 }, { s: 3, k: 2, inv: 1 }] },

  // ---- Galerie des Œuvres (deuxième salle, Siècle 6 et plus) ----
  faussaire: { n: 'Le Faussaire', hp: [52, 56], col: '#6b4a2a', pat: 'cycle', moves: [{ a: 9 }, { b: 10, s: 1 }, { a: 6, h: 2 }] },
  critique: { n: 'La Critique acerbe', hp: [48, 52], col: '#3d3d55', pat: 'cycle', moves: [{ w: 2, tax: 1, a: 5 }, { a: 12 }, { v: 2, a: 6 }] },
  vernis: { n: 'Vernis craquelé', hp: [60, 64], col: '#8a6a1c', pat: 'cycle', moves: [{ b: 16 }, { a: 14 }, { b: 10, a: 6 }] },
  choeur: { n: 'Chœur dissonant', hp: [20, 24], col: '#4d2a5e', pat: 'rand', moves: [{ a: 5 }, { a: 3, h: 2 }, { s: 1, b: 4 }] },
  censeur: { n: 'Le Censeur', hp: [108, 112], col: '#1f1f1f', pat: 'cycle', elite: 1, moves: [{ cen: 1, a: 8 }, { a: 18 }, { a: 7, h: 2, v: 1 }] },
  iconoclaste: { n: "L'Iconoclaste", hp: [118, 122], col: '#5a1a12', pat: 'cycle', elite: 1, moves: [{ burn: 2, a: 10 }, { s: 2, b: 10 }, { a: 24 }] },
  silence: { n: 'Le Grand Silence', hp: [220, 220], col: '#15161f', pat: 'cycle', boss: 1, p2: 5,
    moves: [{ a: 12, h: 2 }, { sil: 3, b: 20 }, { a: 30 }, { s: 3, k: 2 }, { cen: 1, a: 16 }],
    moves9: [{ a: 12, h: 2, sil: 3 }, { sil: 3, b: 24 }, { a: 32 }, { s: 3, k: 2, sil: 3 }, { cen: 1, a: 18 }] },
};

const ENCOUNTERS = {
  easy: [['rongeur'], ['tache'], ['brouillard'], ['ver', 'ver']],
  hard: [['copiste'], ['pilleur'], ['rongeur', 'ver'], ['ver', 'ver', 'ver'], ['tache', 'rongeur']],
  elite: [['revisionniste'], ['gardien']],
  boss: [['anachronisme']],
};
const ENCOUNTERS2 = {
  easy: [['faussaire'], ['critique'], ['vernis'], ['choeur', 'choeur']],
  hard: [['choeur', 'choeur', 'choeur'], ['critique', 'choeur'], ['faussaire', 'choeur'], ['vernis', 'critique']],
  elite: [['censeur'], ['iconoclaste']],
  boss: [['silence']],
};
