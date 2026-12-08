"""Génère jeu/cards-sections.js : une carte par leçon de Géopolitique, Littérature, Musique et Beaux-arts.

Usage : python3 tools/gen_jeu_cards.py
Les effets viennent de modèles par section (plusieurs cartes partagent les mêmes statistiques).
La Géopolitique est datée (Frise) ; les autres sections sont « hors du temps » et ont leur propre mécanique.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Géopolitique : nom de carte sans date (la date ne doit jamais se lire sur la carte) et date de l'événement.
GEO = {
    'ww-1': ('Attentat de Sarajevo', 1914.49, '28 juin 1914'),
    'ww-2': ('Bataille de Verdun', 1916.14, '21 février 1916'),
    'ww-3': ('Entrée en guerre des États-Unis', 1917.27, 'avril 1917'),
    'ww-4': ('Armistice de Rethondes', 1918.86, '11 novembre 1918'),
    'gb1-1': ('Tannenberg', 1914.66, 'fin août 1914'),
    'gb1-2': ('Les gaz à Ypres', 1915.31, '22 avril 1915'),
    'gb1-3': ('Offensive de la Somme', 1916.5, '1er juillet 1916'),
    'gb1-4': ('Chemin des Dames', 1917.29, 'avril 1917'),
    'fp1-1': ('Permissions des poilus', 1915.2, '1915'),
    'fp1-2': ('Casque Adrian', 1915.5, '1915'),
    'fp1-3': ('Foch généralissime', 1918.3, '1918'),
    'fp1-4': ('Le Soldat inconnu', 1920.86, '11 novembre 1920'),
    'gm-1': ('Accords de Munich', 1938.75, 'septembre 1938'),
    'gm-2': ('Entrevue de Montoire', 1940.81, '1940'),
    'gm-3': ('Opération Barbarossa', 1941.47, '22 juin 1941'),
    'gm-4': ('Conférence de Wannsee', 1942.05, 'janvier 1942'),
    'gm-5': ('Débarquement en Normandie', 1944.43, '6 juin 1944'),
    'gb2-1': ('Évacuation de Dunkerque', 1940.41, 'fin mai 1940'),
    'gb2-2': ('Bataille de Moscou', 1941.92, 'décembre 1941'),
    'gb2-3': ("Débarquement en Afrique du Nord", 1942.86, 'novembre 1942'),
    'gb2-4': ('Libération de Paris', 1944.65, '25 août 1944'),
    'pac-1': ('Pearl Harbor', 1941.93, '7 décembre 1941'),
    'pac-2': ('Midway', 1942.43, 'juin 1942'),
    'pac-3': ('Golfe de Leyte', 1944.8, 'octobre 1944'),
    'pac-4': ('Hiroshima', 1945.6, '6 août 1945'),
    'gf-1': ('Conférence de Yalta', 1945.12, 'février 1945'),
    'gf-2': ('Blocus de Berlin', 1948.5, '1948'),
    'gf-3': ('Crise de Cuba', 1962.8, 'octobre 1962'),
    'gf-4': ('Spoutnik', 1957.76, '4 octobre 1957'),
    'dec-1': ("Indépendance de l'Inde", 1947.62, '15 août 1947'),
    'dec-2': ('Diên Biên Phu', 1954.4, '1954'),
    'dec-3': ('Toussaint rouge', 1954.83, '1er novembre 1954'),
    'dec-4': ('Conférence de Bandung', 1955.3, '1955'),
    'ue-1': ('Déclaration Schuman', 1950.35, '9 mai 1950'),
    'ue-2': ('Entrée du Royaume-Uni', 1973.0, '1973'),
    'ue-3': ('Traité de Maastricht', 1992.1, '1992'),
    'ue-4': ('Parlement européen élu', 1979.45, '1979'),
    'sep-1': ('Attentats du 11 septembre', 2001.69, '11 septembre 2001'),
    'sep-2': ("Guerre d'Afghanistan", 2001.77, '7 octobre 2001'),
}

# Modèles d'effets par section : (coût, rareté, effets, épuisée)
TPL = {
    'geopolitique': [
        (1, 'c', {'dmg': 8}, 0), (1, 'c', {'block': 8}, 0), (2, 'c', {'dmg': 6, 'aoe': 1}, 0),
        (1, 'c', {'weak': 2, 'vuln': 1}, 0), (2, 'r', {'dmg': 15, 'vuln': 1}, 0), (1, 'c', {'draw': 2}, 0),
    ],
    'litterature': [
        (1, 'c', {'dmg': 7}, 0), (1, 'c', {'block': 7}, 0), (1, 'c', {'dmg': 4, 'draw': 1}, 0),
        (2, 'r', {'dmg': 12, 'weak': 1}, 0), (0, 'c', {'dmg': 3}, 0), (1, 'c', {'vuln': 2, 'block': 3}, 0),
    ],
    'musique': [
        (1, 'c', {'dmg': 4}, 0), (1, 'c', {'block': 4}, 0), (0, 'c', {'dmg': 2}, 0),
        (2, 'r', {'dmg': 4, 'hits': 2}, 0), (1, 'c', {'dmg': 3, 'block': 3}, 0),
    ],
    'beaux-arts': [
        (1, 'c', {'block': 6}, 0), (2, 'r', {'block': 11}, 0), (1, 'c', {'dmg': 5}, 0),
    ],
}
SEC = {'geopolitique': 'geo', 'litterature': 'lit', 'musique': 'mus', 'beaux-arts': 'art'}
TYPE = {'geopolitique': 'Événement', 'litterature': 'Œuvre', 'musique': 'Œuvre', 'beaux-arts': 'Œuvre'}


def short(title):
    t = re.sub(r'\s*\([^)]*\d{3,4}[^)]*\)', '', title).strip()  # retire « (1862) »
    t = t.replace('« ', '« ').replace(' »', ' »')
    return t


def main():
    data = json.load(open(os.path.join(ROOT, 'data', 'content.json'), encoding='utf-8'))
    cards = []
    for ch in data['chapters']:
        if ch['id'] not in TPL:
            continue
        tpls, k = TPL[ch['id']], 0
        for th in ch['themes']:
            for le in th['lessons']:
                c, r, e, x = tpls[k % len(tpls)]
                k += 1
                card = {'id': 'x-' + le['id'], 'l': le['id'], 'sec': SEC[ch['id']], 'n': short(le['title']),
                        'th': th['title'], 't': TYPE[ch['id']], 'em': th.get('emoji') or ch.get('emoji') or '📘',
                        'c': c, 'r': r, 'e': dict(e)}
                if x:
                    card['x'] = 1
                if ch['id'] == 'geopolitique':
                    n, y, d = GEO[le['id']]
                    card.update({'n': n, 'y': y, 'd': d})
                else:
                    card['y'] = None
                cards.append(card)
    out = os.path.join(ROOT, 'jeu', 'cards-sections.js')
    with open(out, 'w', encoding='utf-8') as f:
        f.write("'use strict';\n// Généré par tools/gen_jeu_cards.py à partir de data/content.json : ne pas modifier à la main.\n")
        f.write('const SECTION_CARDS = ' + json.dumps(cards, ensure_ascii=False, indent=0) + ';\n')
        f.write('CARDS.push(...SECTION_CARDS);\n')
    print(len(cards), 'cartes ->', out)


if __name__ == '__main__':
    main()
