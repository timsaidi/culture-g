'use strict';
// Généré par tools/gen_jeu_cards.py à partir de data/content.json : ne pas modifier à la main.
const SECTION_CARDS = [
{
"id": "x-ww-1",
"l": "ww-1",
"sec": "geo",
"n": "Attentat de Sarajevo",
"th": "La Première Guerre mondiale",
"t": "Événement",
"em": "🎖️",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1914.49,
"d": "28 juin 1914"
},
{
"id": "x-ww-2",
"l": "ww-2",
"sec": "geo",
"n": "Bataille de Verdun",
"th": "La Première Guerre mondiale",
"t": "Événement",
"em": "🎖️",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1916.14,
"d": "21 février 1916"
},
{
"id": "x-ww-3",
"l": "ww-3",
"sec": "geo",
"n": "Entrée en guerre des États-Unis",
"th": "La Première Guerre mondiale",
"t": "Événement",
"em": "🎖️",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1917.27,
"d": "avril 1917"
},
{
"id": "x-ww-4",
"l": "ww-4",
"sec": "geo",
"n": "Armistice de Rethondes",
"th": "La Première Guerre mondiale",
"t": "Événement",
"em": "🎖️",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1918.86,
"d": "11 novembre 1918"
},
{
"id": "x-gb1-1",
"l": "gb1-1",
"sec": "geo",
"n": "Tannenberg",
"th": "14-18 : les grandes batailles",
"t": "Événement",
"em": "💥",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1914.66,
"d": "fin août 1914"
},
{
"id": "x-gb1-2",
"l": "gb1-2",
"sec": "geo",
"n": "Les gaz à Ypres",
"th": "14-18 : les grandes batailles",
"t": "Événement",
"em": "💥",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1915.31,
"d": "22 avril 1915"
},
{
"id": "x-gb1-3",
"l": "gb1-3",
"sec": "geo",
"n": "Offensive de la Somme",
"th": "14-18 : les grandes batailles",
"t": "Événement",
"em": "💥",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1916.5,
"d": "1er juillet 1916"
},
{
"id": "x-gb1-4",
"l": "gb1-4",
"sec": "geo",
"n": "Chemin des Dames",
"th": "14-18 : les grandes batailles",
"t": "Événement",
"em": "💥",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1917.29,
"d": "avril 1917"
},
{
"id": "x-fp1-1",
"l": "fp1-1",
"sec": "geo",
"n": "Permissions des poilus",
"th": "14-18 : soldats, armes et figures",
"t": "Événement",
"em": "🎖️",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1915.2,
"d": "1915"
},
{
"id": "x-fp1-2",
"l": "fp1-2",
"sec": "geo",
"n": "Casque Adrian",
"th": "14-18 : soldats, armes et figures",
"t": "Événement",
"em": "🎖️",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1915.5,
"d": "1915"
},
{
"id": "x-fp1-3",
"l": "fp1-3",
"sec": "geo",
"n": "Foch généralissime",
"th": "14-18 : soldats, armes et figures",
"t": "Événement",
"em": "🎖️",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1918.3,
"d": "1918"
},
{
"id": "x-fp1-4",
"l": "fp1-4",
"sec": "geo",
"n": "Le Soldat inconnu",
"th": "14-18 : soldats, armes et figures",
"t": "Événement",
"em": "🎖️",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1920.86,
"d": "11 novembre 1920"
},
{
"id": "x-gm-1",
"l": "gm-1",
"sec": "geo",
"n": "Accords de Munich",
"th": "La Seconde Guerre mondiale",
"t": "Événement",
"em": "🪖",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1938.75,
"d": "septembre 1938"
},
{
"id": "x-gm-2",
"l": "gm-2",
"sec": "geo",
"n": "Entrevue de Montoire",
"th": "La Seconde Guerre mondiale",
"t": "Événement",
"em": "🪖",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1940.81,
"d": "1940"
},
{
"id": "x-gm-3",
"l": "gm-3",
"sec": "geo",
"n": "Opération Barbarossa",
"th": "La Seconde Guerre mondiale",
"t": "Événement",
"em": "🪖",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1941.47,
"d": "22 juin 1941"
},
{
"id": "x-gm-4",
"l": "gm-4",
"sec": "geo",
"n": "Conférence de Wannsee",
"th": "La Seconde Guerre mondiale",
"t": "Événement",
"em": "🪖",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1942.05,
"d": "janvier 1942"
},
{
"id": "x-gm-5",
"l": "gm-5",
"sec": "geo",
"n": "Débarquement en Normandie",
"th": "La Seconde Guerre mondiale",
"t": "Événement",
"em": "🪖",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1944.43,
"d": "6 juin 1944"
},
{
"id": "x-gb2-1",
"l": "gb2-1",
"sec": "geo",
"n": "Évacuation de Dunkerque",
"th": "39-45 : les grandes batailles",
"t": "Événement",
"em": "✈️",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1940.41,
"d": "fin mai 1940"
},
{
"id": "x-gb2-2",
"l": "gb2-2",
"sec": "geo",
"n": "Bataille de Moscou",
"th": "39-45 : les grandes batailles",
"t": "Événement",
"em": "✈️",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1941.92,
"d": "décembre 1941"
},
{
"id": "x-gb2-3",
"l": "gb2-3",
"sec": "geo",
"n": "Débarquement en Afrique du Nord",
"th": "39-45 : les grandes batailles",
"t": "Événement",
"em": "✈️",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1942.86,
"d": "novembre 1942"
},
{
"id": "x-gb2-4",
"l": "gb2-4",
"sec": "geo",
"n": "Libération de Paris",
"th": "39-45 : les grandes batailles",
"t": "Événement",
"em": "✈️",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1944.65,
"d": "25 août 1944"
},
{
"id": "x-pac-1",
"l": "pac-1",
"sec": "geo",
"n": "Pearl Harbor",
"th": "39-45 : la guerre du Pacifique",
"t": "Événement",
"em": "🌊",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1941.93,
"d": "7 décembre 1941"
},
{
"id": "x-pac-2",
"l": "pac-2",
"sec": "geo",
"n": "Midway",
"th": "39-45 : la guerre du Pacifique",
"t": "Événement",
"em": "🌊",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1942.43,
"d": "juin 1942"
},
{
"id": "x-pac-3",
"l": "pac-3",
"sec": "geo",
"n": "Golfe de Leyte",
"th": "39-45 : la guerre du Pacifique",
"t": "Événement",
"em": "🌊",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1944.8,
"d": "octobre 1944"
},
{
"id": "x-pac-4",
"l": "pac-4",
"sec": "geo",
"n": "Hiroshima",
"th": "39-45 : la guerre du Pacifique",
"t": "Événement",
"em": "🌊",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1945.6,
"d": "6 août 1945"
},
{
"id": "x-gf-1",
"l": "gf-1",
"sec": "geo",
"n": "Conférence de Yalta",
"th": "La guerre froide",
"t": "Événement",
"em": "🧱",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1945.12,
"d": "février 1945"
},
{
"id": "x-gf-2",
"l": "gf-2",
"sec": "geo",
"n": "Blocus de Berlin",
"th": "La guerre froide",
"t": "Événement",
"em": "🧱",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1948.5,
"d": "1948"
},
{
"id": "x-gf-3",
"l": "gf-3",
"sec": "geo",
"n": "Crise de Cuba",
"th": "La guerre froide",
"t": "Événement",
"em": "🧱",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1962.8,
"d": "octobre 1962"
},
{
"id": "x-gf-4",
"l": "gf-4",
"sec": "geo",
"n": "Spoutnik",
"th": "La guerre froide",
"t": "Événement",
"em": "🧱",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1957.76,
"d": "4 octobre 1957"
},
{
"id": "x-dec-1",
"l": "dec-1",
"sec": "geo",
"n": "Indépendance de l'Inde",
"th": "La décolonisation",
"t": "Événement",
"em": "🌍",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1947.62,
"d": "15 août 1947"
},
{
"id": "x-dec-2",
"l": "dec-2",
"sec": "geo",
"n": "Diên Biên Phu",
"th": "La décolonisation",
"t": "Événement",
"em": "🌍",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1954.4,
"d": "1954"
},
{
"id": "x-dec-3",
"l": "dec-3",
"sec": "geo",
"n": "Toussaint rouge",
"th": "La décolonisation",
"t": "Événement",
"em": "🌍",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 1954.83,
"d": "1er novembre 1954"
},
{
"id": "x-dec-4",
"l": "dec-4",
"sec": "geo",
"n": "Conférence de Bandung",
"th": "La décolonisation",
"t": "Événement",
"em": "🌍",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 1955.3,
"d": "1955"
},
{
"id": "x-ue-1",
"l": "ue-1",
"sec": "geo",
"n": "Déclaration Schuman",
"th": "La construction européenne",
"t": "Événement",
"em": "🇪🇺",
"c": 1,
"r": "c",
"e": {
"weak": 2,
"vuln": 1
},
"y": 1950.35,
"d": "9 mai 1950"
},
{
"id": "x-ue-2",
"l": "ue-2",
"sec": "geo",
"n": "Entrée du Royaume-Uni",
"th": "La construction européenne",
"t": "Événement",
"em": "🇪🇺",
"c": 2,
"r": "r",
"e": {
"dmg": 15,
"vuln": 1
},
"y": 1973.0,
"d": "1973"
},
{
"id": "x-ue-3",
"l": "ue-3",
"sec": "geo",
"n": "Traité de Maastricht",
"th": "La construction européenne",
"t": "Événement",
"em": "🇪🇺",
"c": 1,
"r": "c",
"e": {
"draw": 2
},
"y": 1992.1,
"d": "1992"
},
{
"id": "x-ue-4",
"l": "ue-4",
"sec": "geo",
"n": "Parlement européen élu",
"th": "La construction européenne",
"t": "Événement",
"em": "🇪🇺",
"c": 1,
"r": "c",
"e": {
"dmg": 8
},
"y": 1979.45,
"d": "1979"
},
{
"id": "x-sep-1",
"l": "sep-1",
"sec": "geo",
"n": "Attentats du 11 septembre",
"th": "Le 11 Septembre et ses suites",
"t": "Événement",
"em": "🗽",
"c": 1,
"r": "c",
"e": {
"block": 8
},
"y": 2001.69,
"d": "11 septembre 2001"
},
{
"id": "x-sep-2",
"l": "sep-2",
"sec": "geo",
"n": "Guerre d'Afghanistan",
"th": "Le 11 Septembre et ses suites",
"t": "Événement",
"em": "🗽",
"c": 2,
"r": "c",
"e": {
"dmg": 6,
"aoe": 1
},
"y": 2001.77,
"d": "7 octobre 2001"
},
{
"id": "x-hug-1",
"l": "hug-1",
"sec": "lit",
"n": "Notre-Dame de Paris",
"th": "Victor Hugo",
"t": "Œuvre",
"em": "🖋️",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-hug-2",
"l": "hug-2",
"sec": "lit",
"n": "Les Misérables",
"th": "Victor Hugo",
"t": "Œuvre",
"em": "🖋️",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-hug-3",
"l": "hug-3",
"sec": "lit",
"n": "Hernani et le drame romantique",
"th": "Victor Hugo",
"t": "Œuvre",
"em": "🖋️",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-hug-4",
"l": "hug-4",
"sec": "lit",
"n": "Les Contemplations, l'exil et la gloire",
"th": "Victor Hugo",
"t": "Œuvre",
"em": "🖋️",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-hug-5",
"l": "hug-5",
"sec": "lit",
"n": "Hugo poète : des Orientales à La Légende des siècles",
"th": "Victor Hugo",
"t": "Œuvre",
"em": "🖋️",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-mol-1",
"l": "mol-1",
"sec": "lit",
"n": "Le Tartuffe",
"th": "Molière",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-mol-2",
"l": "mol-2",
"sec": "lit",
"n": "Dom Juan et Le Misanthrope",
"th": "Molière",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-mol-3",
"l": "mol-3",
"sec": "lit",
"n": "L'Avare et Les Fourberies de Scapin",
"th": "Molière",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-mol-4",
"l": "mol-4",
"sec": "lit",
"n": "Le Bourgeois gentilhomme et Le Malade imaginaire",
"th": "Molière",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-zol-1",
"l": "zol-1",
"sec": "lit",
"n": "Les Rougon-Macquart et L'Assommoir",
"th": "Émile Zola",
"t": "Œuvre",
"em": "⛏️",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-zol-2",
"l": "zol-2",
"sec": "lit",
"n": "Germinal",
"th": "Émile Zola",
"t": "Œuvre",
"em": "⛏️",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-zol-3",
"l": "zol-3",
"sec": "lit",
"n": "Nana, Au Bonheur des Dames et La Bête humaine",
"th": "Émile Zola",
"t": "Œuvre",
"em": "⛏️",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-zol-4",
"l": "zol-4",
"sec": "lit",
"n": "« J'accuse...! »",
"th": "Émile Zola",
"t": "Œuvre",
"em": "⛏️",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-flb-1",
"l": "flb-1",
"sec": "lit",
"n": "Madame Bovary",
"th": "Gustave Flaubert",
"t": "Œuvre",
"em": "🦜",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-flb-2",
"l": "flb-2",
"sec": "lit",
"n": "Salammbô, L'Éducation sentimentale et Trois contes",
"th": "Gustave Flaubert",
"t": "Œuvre",
"em": "🦜",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-mau-1",
"l": "mau-1",
"sec": "lit",
"n": "Boule de suif et les nouvelles",
"th": "Guy de Maupassant",
"t": "Œuvre",
"em": "🚃",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-mau-2",
"l": "mau-2",
"sec": "lit",
"n": "Bel-Ami et Une vie",
"th": "Guy de Maupassant",
"t": "Œuvre",
"em": "🚃",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-ver-1",
"l": "ver-1",
"sec": "lit",
"n": "Au centre de la Terre et vers la Lune",
"th": "Jules Verne",
"t": "Œuvre",
"em": "🚀",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-ver-2",
"l": "ver-2",
"sec": "lit",
"n": "Vingt mille lieues sous les mers",
"th": "Jules Verne",
"t": "Œuvre",
"em": "🚀",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-ver-3",
"l": "ver-3",
"sec": "lit",
"n": "Le Tour du monde en 80 jours et Michel Strogoff",
"th": "Jules Verne",
"t": "Œuvre",
"em": "🚀",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-cam-1",
"l": "cam-1",
"sec": "lit",
"n": "L'Étranger",
"th": "Albert Camus",
"t": "Œuvre",
"em": "☀️",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-cam-2",
"l": "cam-2",
"sec": "lit",
"n": "Le Mythe de Sisyphe et La Peste",
"th": "Albert Camus",
"t": "Œuvre",
"em": "☀️",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-cam-3",
"l": "cam-3",
"sec": "lit",
"n": "Le Nobel, la rupture avec Sartre et la mort",
"th": "Albert Camus",
"t": "Œuvre",
"em": "☀️",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-shk-1",
"l": "shk-1",
"sec": "lit",
"n": "Roméo et Juliette",
"th": "William Shakespeare",
"t": "Œuvre",
"em": "💀",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-shk-2",
"l": "shk-2",
"sec": "lit",
"n": "Hamlet",
"th": "William Shakespeare",
"t": "Œuvre",
"em": "💀",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-shk-3",
"l": "shk-3",
"sec": "lit",
"n": "Macbeth, Othello et Le Roi Lear",
"th": "William Shakespeare",
"t": "Œuvre",
"em": "💀",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-shk-4",
"l": "shk-4",
"sec": "lit",
"n": "Comédies, Tempête et héritage",
"th": "William Shakespeare",
"t": "Œuvre",
"em": "💀",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-bal-1",
"l": "bal-1",
"sec": "lit",
"n": "La Comédie humaine et Le Père Goriot",
"th": "Honoré de Balzac",
"t": "Œuvre",
"em": "☕",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-bal-2",
"l": "bal-2",
"sec": "lit",
"n": "Eugénie Grandet, La Peau de chagrin, Illusions perdues",
"th": "Honoré de Balzac",
"t": "Œuvre",
"em": "☕",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-pro-1",
"l": "pro-1",
"sec": "lit",
"n": "Du côté de chez Swann et la madeleine",
"th": "Marcel Proust",
"t": "Œuvre",
"em": "🧁",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-pro-2",
"l": "pro-2",
"sec": "lit",
"n": "De Balbec au Temps retrouvé",
"th": "Marcel Proust",
"t": "Œuvre",
"em": "🧁",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-bau-1",
"l": "bau-1",
"sec": "lit",
"n": "Les Fleurs du mal",
"th": "Charles Baudelaire",
"t": "Œuvre",
"em": "🥀",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-bau-2",
"l": "bau-2",
"sec": "lit",
"n": "Le Spleen de Paris et la modernité",
"th": "Charles Baudelaire",
"t": "Œuvre",
"em": "🥀",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-rac-1",
"l": "rac-1",
"sec": "lit",
"n": "Andromaque, Britannicus et Bérénice",
"th": "Jean Racine",
"t": "Œuvre",
"em": "👑",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-rac-2",
"l": "rac-2",
"sec": "lit",
"n": "Phèdre et les pièces sacrées",
"th": "Jean Racine",
"t": "Œuvre",
"em": "👑",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-dum-1",
"l": "dum-1",
"sec": "lit",
"n": "Les Trois Mousquetaires",
"th": "Alexandre Dumas",
"t": "Œuvre",
"em": "⚔️",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-dum-2",
"l": "dum-2",
"sec": "lit",
"n": "Le Comte de Monte-Cristo",
"th": "Alexandre Dumas",
"t": "Œuvre",
"em": "⚔️",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-vol-1",
"l": "vol-1",
"sec": "lit",
"n": "Candide et les contes",
"th": "Voltaire",
"t": "Œuvre",
"em": "🪶",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-vol-2",
"l": "vol-2",
"sec": "lit",
"n": "L'affaire Calas et le combat pour la tolérance",
"th": "Voltaire",
"t": "Œuvre",
"em": "🪶",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-mtg-1",
"l": "mtg-1",
"sec": "lit",
"n": "Les Essais : « Que sais-je ? »",
"th": "Michel de Montaigne",
"t": "Œuvre",
"em": "🗼",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-mtg-2",
"l": "mtg-2",
"sec": "lit",
"n": "La Boétie, les cannibales et l'autre",
"th": "Michel de Montaigne",
"t": "Œuvre",
"em": "🗼",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-rou-1",
"l": "rou-1",
"sec": "lit",
"n": "Les Discours et Du contrat social",
"th": "Jean-Jacques Rousseau",
"t": "Œuvre",
"em": "🌿",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-rou-2",
"l": "rou-2",
"sec": "lit",
"n": "Émile, La Nouvelle Héloïse et Les Confessions",
"th": "Jean-Jacques Rousseau",
"t": "Œuvre",
"em": "🌿",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-std-1",
"l": "std-1",
"sec": "lit",
"n": "Le Rouge et le Noir",
"th": "Stendhal",
"t": "Œuvre",
"em": "🟥",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-std-2",
"l": "std-2",
"sec": "lit",
"n": "La Chartreuse de Parme et la cristallisation",
"th": "Stendhal",
"t": "Œuvre",
"em": "🟥",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-rim-1",
"l": "rim-1",
"sec": "lit",
"n": "Les poèmes de l'adolescence et la Lettre du voyant",
"th": "Arthur Rimbaud",
"t": "Œuvre",
"em": "🚣",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-rim-2",
"l": "rim-2",
"sec": "lit",
"n": "Une saison en enfer, les Illuminations et le silence",
"th": "Arthur Rimbaud",
"t": "Œuvre",
"em": "🚣",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-myth-1",
"l": "myth-1",
"sec": "lit",
"n": "Les dieux de l'Olympe",
"th": "La mythologie grecque",
"t": "Œuvre",
"em": "🏛️",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-myth-2",
"l": "myth-2",
"sec": "lit",
"n": "Les héros grecs",
"th": "La mythologie grecque",
"t": "Œuvre",
"em": "🏛️",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-myth-3",
"l": "myth-3",
"sec": "lit",
"n": "L'Iliade et l'Odyssée",
"th": "La mythologie grecque",
"t": "Œuvre",
"em": "🏛️",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-myth-4",
"l": "myth-4",
"sec": "lit",
"n": "Les expressions héritées des mythes",
"th": "La mythologie grecque",
"t": "Œuvre",
"em": "🏛️",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-tc-1",
"l": "tc-1",
"sec": "lit",
"n": "Molière, une vie de théâtre",
"th": "Molière et le théâtre classique",
"t": "Œuvre",
"em": "🎭",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-tc-2",
"l": "tc-2",
"sec": "lit",
"n": "Les comédies de Molière",
"th": "Molière et le théâtre classique",
"t": "Œuvre",
"em": "🎭",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-tc-3",
"l": "tc-3",
"sec": "lit",
"n": "Corneille et Le Cid",
"th": "Molière et le théâtre classique",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-tc-4",
"l": "tc-4",
"sec": "lit",
"n": "Racine et les règles classiques",
"th": "Molière et le théâtre classique",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-lit-1",
"l": "lit-1",
"sec": "lit",
"n": "Victor Hugo, le géant du siècle",
"th": "Les grands écrivains du XIXᵉ siècle",
"t": "Œuvre",
"em": "🖋️",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-lit-2",
"l": "lit-2",
"sec": "lit",
"n": "Balzac, Stendhal et Dumas",
"th": "Les grands écrivains du XIXᵉ siècle",
"t": "Œuvre",
"em": "🖋️",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-lit-3",
"l": "lit-3",
"sec": "lit",
"n": "1857 : Flaubert et Baudelaire au tribunal",
"th": "Les grands écrivains du XIXᵉ siècle",
"t": "Œuvre",
"em": "🖋️",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-lit-4",
"l": "lit-4",
"sec": "lit",
"n": "Zola, le naturalisme et leurs contemporains",
"th": "Les grands écrivains du XIXᵉ siècle",
"t": "Œuvre",
"em": "🖋️",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-rom-1",
"l": "rom-1",
"sec": "lit",
"n": "Don Quichotte, Robinson et Gulliver",
"th": "Les grands romans étrangers",
"t": "Œuvre",
"em": "📚",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-rom-2",
"l": "rom-2",
"sec": "lit",
"n": "Le roman anglais au XIXᵉ siècle",
"th": "Les grands romans étrangers",
"t": "Œuvre",
"em": "📚",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-rom-3",
"l": "rom-3",
"sec": "lit",
"n": "Les géants russes",
"th": "Les grands romans étrangers",
"t": "Œuvre",
"em": "📚",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-rom-4",
"l": "rom-4",
"sec": "lit",
"n": "Le grand roman américain",
"th": "Les grands romans étrangers",
"t": "Œuvre",
"em": "📚",
"c": 1,
"r": "c",
"e": {
"dmg": 4,
"draw": 1
},
"y": null
},
{
"id": "x-rom-5",
"l": "rom-5",
"sec": "lit",
"n": "Grands romans du XXᵉ siècle",
"th": "Les grands romans étrangers",
"t": "Œuvre",
"em": "📚",
"c": 2,
"r": "r",
"e": {
"dmg": 12,
"weak": 1
},
"y": null
},
{
"id": "x-poe-1",
"l": "poe-1",
"sec": "lit",
"n": "Les outils du poète et les classiques",
"th": "La poésie",
"t": "Œuvre",
"em": "🪶",
"c": 0,
"r": "c",
"e": {
"dmg": 3
},
"y": null
},
{
"id": "x-poe-2",
"l": "poe-2",
"sec": "lit",
"n": "Verlaine, la musique des vers",
"th": "La poésie",
"t": "Œuvre",
"em": "🪶",
"c": 1,
"r": "c",
"e": {
"vuln": 2,
"block": 3
},
"y": null
},
{
"id": "x-poe-3",
"l": "poe-3",
"sec": "lit",
"n": "Rimbaud, le poète précoce",
"th": "La poésie",
"t": "Œuvre",
"em": "🪶",
"c": 1,
"r": "c",
"e": {
"dmg": 7
},
"y": null
},
{
"id": "x-poe-4",
"l": "poe-4",
"sec": "lit",
"n": "Apollinaire, le poète de la modernité",
"th": "La poésie",
"t": "Œuvre",
"em": "🪶",
"c": 1,
"r": "c",
"e": {
"block": 7
},
"y": null
},
{
"id": "x-ri-1",
"l": "ri-1",
"sec": "art",
"n": "Florence, berceau de la Renaissance",
"th": "La Renaissance italienne",
"t": "Œuvre",
"em": "🖌️",
"c": 1,
"r": "c",
"e": {
"block": 6
},
"y": null
},
{
"id": "x-ri-2",
"l": "ri-2",
"sec": "art",
"n": "Léonard de Vinci",
"th": "La Renaissance italienne",
"t": "Œuvre",
"em": "🖌️",
"c": 2,
"r": "r",
"e": {
"block": 11
},
"y": null
},
{
"id": "x-ri-3",
"l": "ri-3",
"sec": "art",
"n": "Michel-Ange",
"th": "La Renaissance italienne",
"t": "Œuvre",
"em": "🖌️",
"c": 1,
"r": "c",
"e": {
"dmg": 5
},
"y": null
},
{
"id": "x-ri-4",
"l": "ri-4",
"sec": "art",
"n": "Raphaël et Venise",
"th": "La Renaissance italienne",
"t": "Œuvre",
"em": "🖌️",
"c": 1,
"r": "c",
"e": {
"block": 6
},
"y": null
},
{
"id": "x-imp-1",
"l": "imp-1",
"sec": "art",
"n": "Naissance du mouvement : du Salon des refusés à 1874",
"th": "L'impressionnisme",
"t": "Œuvre",
"em": "🎨",
"c": 2,
"r": "r",
"e": {
"block": 11
},
"y": null
},
{
"id": "x-imp-2",
"l": "imp-2",
"sec": "art",
"n": "Les grands peintres impressionnistes",
"th": "L'impressionnisme",
"t": "Œuvre",
"em": "🎨",
"c": 1,
"r": "c",
"e": {
"dmg": 5
},
"y": null
},
{
"id": "x-imp-3",
"l": "imp-3",
"sec": "art",
"n": "Techniques : la lumière, le plein air, la touche",
"th": "L'impressionnisme",
"t": "Œuvre",
"em": "🎨",
"c": 1,
"r": "c",
"e": {
"block": 6
},
"y": null
},
{
"id": "x-imp-4",
"l": "imp-4",
"sec": "art",
"n": "Héritage : post-impressionnisme et au-delà",
"th": "L'impressionnisme",
"t": "Œuvre",
"em": "🎨",
"c": 2,
"r": "r",
"e": {
"block": 11
},
"y": null
},
{
"id": "x-pic-1",
"l": "pic-1",
"sec": "art",
"n": "Picasso, les périodes bleue et rose",
"th": "Picasso et l'art moderne",
"t": "Œuvre",
"em": "🖼️",
"c": 1,
"r": "c",
"e": {
"dmg": 5
},
"y": null
},
{
"id": "x-pic-2",
"l": "pic-2",
"sec": "art",
"n": "Les Demoiselles d'Avignon et le cubisme",
"th": "Picasso et l'art moderne",
"t": "Œuvre",
"em": "🖼️",
"c": 1,
"r": "c",
"e": {
"block": 6
},
"y": null
},
{
"id": "x-pic-3",
"l": "pic-3",
"sec": "art",
"n": "Guernica",
"th": "Picasso et l'art moderne",
"t": "Œuvre",
"em": "🖼️",
"c": 2,
"r": "r",
"e": {
"block": 11
},
"y": null
},
{
"id": "x-pic-4",
"l": "pic-4",
"sec": "art",
"n": "Fauves et abstraits",
"th": "Picasso et l'art moderne",
"t": "Œuvre",
"em": "🖼️",
"c": 1,
"r": "c",
"e": {
"dmg": 5
},
"y": null
},
{
"id": "x-pic-5",
"l": "pic-5",
"sec": "art",
"n": "Dada, surréalisme et pop art",
"th": "Picasso et l'art moderne",
"t": "Œuvre",
"em": "🖼️",
"c": 1,
"r": "c",
"e": {
"block": 6
},
"y": null
},
{
"id": "x-viv-0",
"l": "viv-0",
"sec": "mus",
"n": "Vivaldi, le Prêtre roux",
"th": "Antonio Vivaldi",
"t": "Œuvre",
"em": "🍂",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-viv-1",
"l": "viv-1",
"sec": "mus",
"n": "Les Quatre Saisons",
"th": "Antonio Vivaldi",
"t": "Œuvre",
"em": "🍂",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-viv-2",
"l": "viv-2",
"sec": "mus",
"n": "L'Estro armonico, le Gloria et les opéras",
"th": "Antonio Vivaldi",
"t": "Œuvre",
"em": "🍂",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-bach-0",
"l": "bach-0",
"sec": "mus",
"n": "Bach, le maître du baroque",
"th": "Jean-Sébastien Bach",
"t": "Œuvre",
"em": "🎹",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-bach-1",
"l": "bach-1",
"sec": "mus",
"n": "Les Concertos brandebourgeois",
"th": "Jean-Sébastien Bach",
"t": "Œuvre",
"em": "🎹",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-bach-2",
"l": "bach-2",
"sec": "mus",
"n": "Toccata et fugue, cantates et Passions",
"th": "Jean-Sébastien Bach",
"t": "Œuvre",
"em": "🎹",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-moz-0",
"l": "moz-0",
"sec": "mus",
"n": "Mozart, l'enfant prodige",
"th": "Wolfgang Amadeus Mozart",
"t": "Œuvre",
"em": "🎻",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-moz-1",
"l": "moz-1",
"sec": "mus",
"n": "Petite musique de nuit et Marche turque",
"th": "Wolfgang Amadeus Mozart",
"t": "Œuvre",
"em": "🎻",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-moz-2",
"l": "moz-2",
"sec": "mus",
"n": "Les Noces de Figaro et Don Giovanni",
"th": "Wolfgang Amadeus Mozart",
"t": "Œuvre",
"em": "🎻",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-moz-3",
"l": "moz-3",
"sec": "mus",
"n": "La Flûte enchantée",
"th": "Wolfgang Amadeus Mozart",
"t": "Œuvre",
"em": "🎻",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-moz-4",
"l": "moz-4",
"sec": "mus",
"n": "Le Requiem",
"th": "Wolfgang Amadeus Mozart",
"t": "Œuvre",
"em": "🎻",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-bee-0",
"l": "bee-0",
"sec": "mus",
"n": "Beethoven, le génie sourd",
"th": "Ludwig van Beethoven",
"t": "Œuvre",
"em": "🎼",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-bee-1",
"l": "bee-1",
"sec": "mus",
"n": "La Lettre à Élise et la sonate Clair de lune",
"th": "Ludwig van Beethoven",
"t": "Œuvre",
"em": "🎼",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-bee-2",
"l": "bee-2",
"sec": "mus",
"n": "L'Héroïque et la Cinquième",
"th": "Ludwig van Beethoven",
"t": "Œuvre",
"em": "🎼",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-bee-3",
"l": "bee-3",
"sec": "mus",
"n": "La Neuvième et l'Ode à la joie",
"th": "Ludwig van Beethoven",
"t": "Œuvre",
"em": "🎼",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-cho-0",
"l": "cho-0",
"sec": "mus",
"n": "Chopin, le poète du piano",
"th": "Frédéric Chopin",
"t": "Œuvre",
"em": "🌙",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-cho-1",
"l": "cho-1",
"sec": "mus",
"n": "George Sand et les Préludes",
"th": "Frédéric Chopin",
"t": "Œuvre",
"em": "🌙",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-cho-2",
"l": "cho-2",
"sec": "mus",
"n": "Nocturnes, polonaises et Étude révolutionnaire",
"th": "Frédéric Chopin",
"t": "Œuvre",
"em": "🌙",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-tch-0",
"l": "tch-0",
"sec": "mus",
"n": "Tchaïkovski, l'âme russe",
"th": "Piotr Ilitch Tchaïkovski",
"t": "Œuvre",
"em": "🦢",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-tch-1",
"l": "tch-1",
"sec": "mus",
"n": "Le Lac des cygnes, la Belle au bois dormant, Casse-Noisette",
"th": "Piotr Ilitch Tchaïkovski",
"t": "Œuvre",
"em": "🦢",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-tch-2",
"l": "tch-2",
"sec": "mus",
"n": "Le Concerto n° 1, l'Ouverture 1812 et Eugène Onéguine",
"th": "Piotr Ilitch Tchaïkovski",
"t": "Œuvre",
"em": "🦢",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-dbs-0",
"l": "dbs-0",
"sec": "mus",
"n": "Debussy, le révolutionnaire des sons",
"th": "Claude Debussy",
"t": "Œuvre",
"em": "🌊",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-dbs-1",
"l": "dbs-1",
"sec": "mus",
"n": "Le Faune, La Mer et Pelléas",
"th": "Claude Debussy",
"t": "Œuvre",
"em": "🌊",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-dbs-2",
"l": "dbs-2",
"sec": "mus",
"n": "Clair de lune, les Préludes et Ravel",
"th": "Claude Debussy",
"t": "Œuvre",
"em": "🌊",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-ope-1",
"l": "ope-1",
"sec": "mus",
"n": "Qu'est-ce que l'opéra ?",
"th": "L'opéra : Verdi, Puccini, Bizet",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-ope-2",
"l": "ope-2",
"sec": "mus",
"n": "Giuseppe Verdi",
"th": "L'opéra : Verdi, Puccini, Bizet",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-ope-3",
"l": "ope-3",
"sec": "mus",
"n": "Giacomo Puccini",
"th": "L'opéra : Verdi, Puccini, Bizet",
"t": "Œuvre",
"em": "🎭",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-ope-4",
"l": "ope-4",
"sec": "mus",
"n": "Bizet et Carmen",
"th": "L'opéra : Verdi, Puccini, Bizet",
"t": "Œuvre",
"em": "🎭",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-roc-1",
"l": "roc-1",
"sec": "mus",
"n": "Les racines : blues, rhythm and blues et country",
"th": "Les origines du rock",
"t": "Œuvre",
"em": "🎸",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-roc-2",
"l": "roc-2",
"sec": "mus",
"n": "Bill Haley, Chuck Berry, Little Richard et Buddy Holly",
"th": "Les origines du rock",
"t": "Œuvre",
"em": "🎸",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-roc-3",
"l": "roc-3",
"sec": "mus",
"n": "Elvis Presley, le King",
"th": "Les origines du rock",
"t": "Œuvre",
"em": "🎸",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-roc-4",
"l": "roc-4",
"sec": "mus",
"n": "Le rock en France : Johnny Hallyday et les yé-yé",
"th": "Les origines du rock",
"t": "Œuvre",
"em": "🎸",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-btl-0",
"l": "btl-0",
"sec": "mus",
"n": "Quatre garçons de Liverpool",
"th": "Les Beatles",
"t": "Œuvre",
"em": "🪲",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-btl-1",
"l": "btl-1",
"sec": "mus",
"n": "La Beatlemania",
"th": "Les Beatles",
"t": "Œuvre",
"em": "🪲",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-btl-2",
"l": "btl-2",
"sec": "mus",
"n": "Les années studio et Sgt. Pepper",
"th": "Les Beatles",
"t": "Œuvre",
"em": "🪲",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-btl-3",
"l": "btl-3",
"sec": "mus",
"n": "Abbey Road, la séparation et l'après",
"th": "Les Beatles",
"t": "Œuvre",
"em": "🪲",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-stn-0",
"l": "stn-0",
"sec": "mus",
"n": "Les mauvais garçons du rock",
"th": "Les Rolling Stones",
"t": "Œuvre",
"em": "👅",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-stn-1",
"l": "stn-1",
"sec": "mus",
"n": "Satisfaction, Altamont et l'exil",
"th": "Les Rolling Stones",
"t": "Œuvre",
"em": "👅",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-stn-2",
"l": "stn-2",
"sec": "mus",
"n": "Soixante ans de rock",
"th": "Les Rolling Stones",
"t": "Œuvre",
"em": "👅",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-que-0",
"l": "que-0",
"sec": "mus",
"n": "Freddie, Brian, Roger et John",
"th": "Queen",
"t": "Œuvre",
"em": "👑",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-que-1",
"l": "que-1",
"sec": "mus",
"n": "Bohemian Rhapsody",
"th": "Queen",
"t": "Œuvre",
"em": "👑",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-que-2",
"l": "que-2",
"sec": "mus",
"n": "Les hymnes et le Live Aid",
"th": "Queen",
"t": "Œuvre",
"em": "👑",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-que-3",
"l": "que-3",
"sec": "mus",
"n": "La disparition de Freddie Mercury",
"th": "Queen",
"t": "Œuvre",
"em": "👑",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-pfl-0",
"l": "pfl-0",
"sec": "mus",
"n": "Syd Barrett et les années psychédéliques",
"th": "Pink Floyd",
"t": "Œuvre",
"em": "🌈",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-pfl-1",
"l": "pfl-1",
"sec": "mus",
"n": "The Dark Side of the Moon",
"th": "Pink Floyd",
"t": "Œuvre",
"em": "🌈",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-pfl-2",
"l": "pfl-2",
"sec": "mus",
"n": "Wish You Were Here et Animals",
"th": "Pink Floyd",
"t": "Œuvre",
"em": "🌈",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-pfl-3",
"l": "pfl-3",
"sec": "mus",
"n": "The Wall",
"th": "Pink Floyd",
"t": "Œuvre",
"em": "🌈",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-mj-0",
"l": "mj-0",
"sec": "mus",
"n": "Des Jackson 5 à Off the Wall",
"th": "Michael Jackson",
"t": "Œuvre",
"em": "🕺",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-mj-1",
"l": "mj-1",
"sec": "mus",
"n": "Thriller, l'album le plus vendu de l'histoire",
"th": "Michael Jackson",
"t": "Œuvre",
"em": "🕺",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-mj-2",
"l": "mj-2",
"sec": "mus",
"n": "Le moonwalk et le Roi de la pop",
"th": "Michael Jackson",
"t": "Œuvre",
"em": "🕺",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-mj-3",
"l": "mj-3",
"sec": "mus",
"n": "Controverses et disparition",
"th": "Michael Jackson",
"t": "Œuvre",
"em": "🕺",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-piaf-1",
"l": "piaf-1",
"sec": "mus",
"n": "La Môme Piaf",
"th": "Édith Piaf",
"t": "Œuvre",
"em": "🐦",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-piaf-2",
"l": "piaf-2",
"sec": "mus",
"n": "Cerdan, l'Olympia et la légende",
"th": "Édith Piaf",
"t": "Œuvre",
"em": "🐦",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-brel-1",
"l": "brel-1",
"sec": "mus",
"n": "Le Grand Jacques",
"th": "Jacques Brel",
"t": "Œuvre",
"em": "⛵",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
},
{
"id": "x-brel-2",
"l": "brel-2",
"sec": "mus",
"n": "Les adieux et les Marquises",
"th": "Jacques Brel",
"t": "Œuvre",
"em": "⛵",
"c": 1,
"r": "c",
"e": {
"dmg": 3,
"block": 3
},
"y": null
},
{
"id": "x-bra-1",
"l": "bra-1",
"sec": "mus",
"n": "Brassens, de Sète à l'impasse Florimont",
"th": "Georges Brassens",
"t": "Œuvre",
"em": "🎶",
"c": 1,
"r": "c",
"e": {
"dmg": 4
},
"y": null
},
{
"id": "x-bra-2",
"l": "bra-2",
"sec": "mus",
"n": "Le poète de la chanson",
"th": "Georges Brassens",
"t": "Œuvre",
"em": "🎶",
"c": 1,
"r": "c",
"e": {
"block": 4
},
"y": null
},
{
"id": "x-gain-1",
"l": "gain-1",
"sec": "mus",
"n": "De Lucien Ginsburg à Gainsbourg",
"th": "Serge Gainsbourg",
"t": "Œuvre",
"em": "🚬",
"c": 0,
"r": "c",
"e": {
"dmg": 2
},
"y": null
},
{
"id": "x-gain-2",
"l": "gain-2",
"sec": "mus",
"n": "Birkin, Melody Nelson et Gainsbarre",
"th": "Serge Gainsbourg",
"t": "Œuvre",
"em": "🚬",
"c": 2,
"r": "r",
"e": {
"dmg": 4,
"hits": 2
},
"y": null
}
];
CARDS.push(...SECTION_CARDS);
