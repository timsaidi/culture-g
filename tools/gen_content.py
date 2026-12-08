import json, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_helpers import *
from packs_lot2 import nap, myth, geo, NAP_IMG, MYTH_IMG, GEO_IMG
from packs_lot3 import ww, eg, hb, lit, WW_IMG, EG_IMG, HB_IMG, LIT_IMG
from packs_cinema1 import debuts, nv, DEB_IMG, NV_IMG
from packs_cinema2 import hit, kub, spi, HIT_IMG, KUB_IMG, SPI_IMG
from packs_cinema3 import cha, kur, cop, CHA_IMG, KUR_IMG, COP_IMG
from packs_hist2 import rome, ma, ren, ROME_IMG, MA_IMG, REN_IMG
from packs_geopol import gm, gf, dec, ue, GM_IMG, GF_IMG, DEC_IMG, UE_IMG
from packs_sci2 import inv, tp, dar, dino, INV_IMG, TP_IMG, DAR_IMG, DINO_IMG
from packs_geo2 import cm, fm, reg, CM_IMG, FM_IMG, REG_IMG
from packs_lit2 import tc, rom, poe, TC_IMG, ROM_IMG, POE_IMG
from packs_art2 import ri, pic, RI_IMG, PIC_IMG
from packs_musique1 import bach, moz, bee, MUS1_IMG
from packs_musique2 import viv, cho, tch, deb, ope, MUS2_IMG
from packs_musique3 import roc, btl, stn, que, pfl, mj, MUS3_IMG
from packs_musique4 import piaf, brel, brassens, gainsbourg, MUS4_IMG
from packs_eco import ecn, ecm, ecc, ecb, ecw, ecf, ECO_IMG
from packs_guerres import gb1, fp1, gb2, pac, GUERRES_IMG
from packs_hist3 import gre, rin, HIST3_IMG
from packs_politique import inst, dg, pom, vge, mit, chi, sar, hol, mac, POL_IMG
from packs_anecdotes import d14, d39, leg, ins, ANEC_IMG
from packs_auteurs1 import hugo, moliere, zola, flaubert, AUT1_IMG
from packs_auteurs2 import maupassant, verne, camus, shakespeare, AUT2_IMG
from packs_difficile import apply_hard, sept, SEPT_IMG
from packs_socio import durkheim, weber, tocqueville, bourdieu, goffman, becker, elias, SOCIO_IMG
from packs_auteurs3 import balzac, proust, baudelaire, racine, dumas, voltaire, AUT3_IMG
from packs_auteurs4 import hugo_poete, montaigne, rousseau, stendhal, rimbaud, AUT4_IMG
from packs_socio2 import marx_socio, simmel, aron, levistrauss, foucault, SOCIO2_IMG
from packs_cinema4 import sco, tar, nol, miy, SCO_IMG, TAR_IMG, NOL_IMG, MIY_IMG

# ===================== HISTOIRE : RÉVOLUTION FRANÇAISE =====================
sRev = W("Révolution française"); sEG = W("États généraux de 1789"); sAR=W("Ancien Régime")
sBast = W("Prise de la Bastille"); sDDHC = W("Déclaration des droits de l'homme et du citoyen de 1789")
sVar = W("Fuite à Varennes"); sMars=W("La Marseillaise"); s10=W("Journée du 10 août 1792")
sValmy=W("Bataille de Valmy"); sTer=W("Terreur (Révolution française)"); sTherm=W("Réaction thermidorienne")
sL16=W("Louis XVI"); sMarat=W("Jean-Paul Marat"); sMA=W("Marie-Antoinette d'Autriche")

rev = [
L("rev-1","La France de 1788 : la crise qui mène à la Révolution", P(
 "En 1788, la France est une monarchie absolue : <b>Louis XVI</b>, roi depuis <b>1774</b>, détient en principe tous les pouvoirs. La société est divisée en <b>trois ordres</b> : le clergé, la noblesse et le <b>tiers état</b>, qui regroupe l'immense majorité de la population (paysans, artisans, bourgeois) et paie l'essentiel des impôts.",
 "Le royaume est au bord de la faillite. Les dépenses de la cour et surtout l'aide à la <b>guerre d'indépendance américaine</b> (1775-1783) ont creusé la dette. Les ministres successifs (Turgot, Necker, Calonne, Loménie de Brienne) proposent de faire payer les privilégiés, mais la noblesse et les parlements s'y opposent.",
 "La tension monte : à Grenoble, le 7 juin 1788, la population soutient son parlement contre le pouvoir royal en lançant des tuiles sur les soldats (la <b>journée des Tuiles</b>). En août 1788, le roi rappelle <b>Necker</b> et convoque les <b>États généraux</b>, une assemblée des trois ordres qui ne s'était plus réunie depuis <b>1614</b>.",
 "À cela s'ajoute une crise économique : de mauvaises récoltes en 1788 et un hiver très rude font flamber le prix du pain. Partout, on rédige des <b>cahiers de doléances</b> pour faire remonter les plaintes au roi. En janvier 1789, l'abbé <b>Sieyès</b> publie un pamphlet célèbre : <i>Qu'est-ce que le tiers état ? Tout.</i>",
 K("À retenir : trois ordres, une dette énorme aggravée par la guerre américaine, et des États généraux convoqués pour 1789, une première depuis 1614.")),
 [sAR, sEG, sRev],
 [N("Combien d'ordres composent la société française d'Ancien Régime ?",3,"Clergé, noblesse et tiers état.",sAR),
  T("Quel roi règne sur la France en 1788 ?",["Louis XVI","Louis 16"],"Louis XVI règne de 1774 à 1792.",sL16),
  N("En quelle année Louis XVI devient-il roi ?",1774,"Il succède à son grand-père Louis XV en 1774.",sL16),
  Q("Quelle guerre a fortement aggravé la dette du royaume ?",["La guerre d'indépendance américaine","La guerre de Cent Ans","La guerre de Trente Ans","La guerre de Crimée"],0,"La France a soutenu les insurgés américains de 1778 à 1783, à grands frais.",sRev),
  Q("Dans quelle ville a lieu la journée des Tuiles (juin 1788) ?",["Grenoble","Lyon","Marseille","Bordeaux"],0,"Les Grenoblois ont lancé des tuiles sur les soldats venus exiler leur parlement.",W("Journée des Tuiles")),
  N("Depuis quelle année les États généraux ne s'étaient-ils plus réunis ?",1614,"Leur dernière réunion datait de 1614, sous Louis XIII.",sEG),
  Q("Quel ministre Louis XVI rappelle-t-il en août 1788 ?",["Necker","Colbert","Richelieu","Mazarin"],0,"Jacques Necker, banquier genevois, était populaire auprès du tiers état.",W("Jacques Necker")),
  Q("Qui publie en 1789 « Qu'est-ce que le tiers état ? » ?",["L'abbé Sieyès","Voltaire","Robespierre","Rousseau"],0,"Emmanuel-Joseph Sieyès y répond : « Tout. »",W("Qu'est-ce que le tiers état ?")),
  Q("Comment s'appellent les registres de plaintes rédigés en 1789 ?",["Les cahiers de doléances","Les lettres de cachet","Les remontrances royales","Les registres paroissiaux"],0,"Chaque paroisse et chaque ordre en a rédigé pour les États généraux.",W("Cahiers de doléances de 1789")),
 ]),
L("rev-2","1789 : des États généraux à la prise de la Bastille", P(
 "Les États généraux s'ouvrent le <b>5 mai 1789</b> à <b>Versailles</b>. Le tiers état, qui a obtenu autant de députés que les deux autres ordres réunis, réclame le vote par tête plutôt que par ordre. Bloqué, il se proclame <b>Assemblée nationale</b> le 17 juin.",
 "Le <b>20 juin</b>, trouvant leur salle fermée, les députés se réunissent dans la salle du <b>Jeu de paume</b> et jurent de ne pas se séparer avant d'avoir donné une constitution à la France. Le 9 juillet, l'Assemblée se déclare <b>constituante</b>.",
 "Le roi concentre des troupes autour de Paris et renvoie Necker le 11 juillet. Les Parisiens s'arment : le <b>14 juillet 1789</b>, ils prennent la <b>Bastille</b>, forteresse-prison symbole de l'arbitraire royal.",
 "Dans les campagnes, c'est la <b>Grande Peur</b>. Pour calmer la situation, l'Assemblée abolit les privilèges lors de la <b>nuit du 4 août</b>, puis adopte le <b>26 août</b> la <b>Déclaration des droits de l'homme et du citoyen</b>. Les 5 et 6 octobre, des Parisiennes marchent sur Versailles et ramènent la famille royale à <b>Paris</b>.",
 K("Ordre clé : 5 mai (États généraux), 20 juin (Jeu de paume), 14 juillet (Bastille), 4 août (privilèges), 26 août (Déclaration).")),
 [sEG, sBast, sDDHC],
 [O("Remets ces événements de 1789 dans l'ordre.",["Ouverture des États généraux","Serment du Jeu de paume","Prise de la Bastille","Abolition des privilèges","Déclaration des droits de l'homme"],"5 mai, 20 juin, 14 juillet, 4 août, 26 août 1789.",sRev),
  Q("Où s'ouvrent les États généraux le 5 mai 1789 ?",["À Versailles","Au Louvre","À Reims","Aux Tuileries"],0,"Ils se réunissent à Versailles, dans la salle des Menus-Plaisirs.",sEG),
  T("Dans quelle salle les députés prêtent-ils serment le 20 juin 1789 ? (la salle du …)",["Jeu de paume","jeu de paume"],"C'est le serment du Jeu de paume.",W("Serment du Jeu de paume")),
  Q("Quel jour de juillet 1789 la Bastille est-elle prise ?",["Le 14 juillet","Le 4 juillet","Le 21 juillet","Le 1er juillet"],0,"Le 14 juillet 1789 ; c'est la fête de la Fédération de 1790 qui est commémorée aujourd'hui.",sBast),
  Q("Que décide l'Assemblée lors de la nuit du 4 août 1789 ?",["L'abolition des privilèges","L'exécution du roi","La déclaration de guerre à l'Autriche","La proclamation de la République"],0,"Les droits féodaux et les privilèges sont abolis.",W("Nuit du 4 août 1789")),
  N("En quelle année est adoptée la Déclaration des droits de l'homme et du citoyen ?",1789,"Le 26 août 1789.",sDDHC),
  Q("Le 17 juin 1789, en quoi le tiers état se proclame-t-il ?",["Assemblée nationale","Convention nationale","Comité de salut public","Commune de Paris"],0,"Il affirme représenter la nation tout entière.",sEG),
  Q("Après les journées des 5 et 6 octobre 1789, où s'installe la famille royale ?",["À Paris, aux Tuileries","À Varennes","À Saint-Cloud","Elle reste à Versailles"],0,"Le peuple ramène « le boulanger, la boulangère et le petit mitron » à Paris.",W("Journées des 5 et 6 octobre 1789")),
 ]),
L("rev-3","De la monarchie constitutionnelle à la République (1791-1792)", P(
 "Dans la nuit du 20 au 21 juin 1791, Louis XVI tente de fuir avec sa famille. Il est reconnu et arrêté à <b>Varennes</b>. La confiance entre le roi et le peuple est brisée ; le 17 juillet, une manifestation qui réclame sa déchéance est réprimée au Champ-de-Mars.",
 "La <b>Constitution de 1791</b> instaure pourtant une <b>monarchie constitutionnelle</b> : le roi garde le pouvoir exécutif, une Assemblée législative vote les lois.",
 "Le 20 avril 1792, la France déclare la guerre au roi de Bohême et de Hongrie, c'est-à-dire à l'<b>Autriche</b>. Quelques jours plus tard, à <b>Strasbourg</b>, <b>Rouget de Lisle</b> compose le <i>Chant de guerre pour l'armée du Rhin</i>, qui deviendra <b>La Marseillaise</b> après avoir été chanté par les fédérés marseillais.",
 "Les défaites et la méfiance envers le roi provoquent l'insurrection du <b>10 août 1792</b> : le palais des <b>Tuileries</b> est pris et le roi suspendu. Le 20 septembre, l'armée française l'emporte à <b>Valmy</b>. Le 21 septembre, la nouvelle assemblée, la <b>Convention</b>, abolit la royauté : c'est le début de la <b>Première République</b>.",
 K("Varennes (1791) ruine l'autorité du roi ; la guerre et le 10 août 1792 font tomber la monarchie ; la République naît en septembre 1792.")),
 [sVar, sMars, s10, sValmy],
 [T("Dans quelle ville Louis XVI est-il arrêté lors de sa fuite en juin 1791 ?",["Varennes","Varennes-en-Argonne"],"À Varennes-en-Argonne, dans la Meuse.",sVar),
  Q("Quel régime instaure la Constitution de 1791 ?",["Une monarchie constitutionnelle","Une république","Un empire","Une monarchie absolue"],0,"Le roi partage le pouvoir avec une assemblée élue.",W("Constitution française du 3 septembre 1791")),
  Q("À quel pays la France déclare-t-elle la guerre en avril 1792 ?",["L'Autriche","L'Angleterre","L'Espagne","La Russie"],0,"Plus précisément au « roi de Bohême et de Hongrie », François II.",sRev),
  T("Qui compose La Marseillaise en 1792 ?",["Rouget de Lisle","Claude Joseph Rouget de Lisle","Rouget de l'Isle"],"Claude Joseph Rouget de Lisle, officier du génie.",sMars),
  Q("Dans quelle ville La Marseillaise est-elle composée ?",["Strasbourg","Marseille","Paris","Lyon"],0,"À Strasbourg ; son nom vient des fédérés marseillais qui la chantaient à Paris.",sMars),
  Q("Quel palais est pris par les insurgés le 10 août 1792 ?",["Les Tuileries","Versailles","Le Louvre","Fontainebleau"],0,"La prise des Tuileries entraîne la suspension du roi.",s10),
  Q("Quelle bataille, le 20 septembre 1792, sauve la Révolution ?",["Valmy","Austerlitz","Waterloo","Fleurus"],0,"La victoire de Valmy arrête l'invasion prussienne.",sValmy),
  N("En quelle année naît la Première République ?",1792,"La Convention abolit la royauté le 21 septembre 1792.",W("Première République (France)")),
  O("Remets ces événements dans l'ordre.",["Fuite à Varennes","Déclaration de guerre à l'Autriche","Prise des Tuileries","Bataille de Valmy","Abolition de la royauté"],"Juin 1791, avril 1792, 10 août, 20 septembre, 21 septembre 1792.",sRev),
 ]),
L("rev-4","La Terreur et la chute de Robespierre (1793-1794)", P(
 "Jugé par la Convention, <b>Louis XVI</b> est guillotiné le <b>21 janvier 1793</b>. La République affronte alors la guerre contre une coalition européenne et des révoltes intérieures, comme en Vendée.",
 "Pour faire face, la Convention crée un <b>Tribunal révolutionnaire</b> (mars 1793) et le <b>Comité de salut public</b> (avril 1793), qui devient le vrai gouvernement. <b>Robespierre</b> y entre en juillet. Le 13 juillet 1793, le journaliste <b>Marat</b> est assassiné dans sa baignoire par <b>Charlotte Corday</b>.",
 "La <b>loi des suspects</b> (17 septembre 1793) permet d'arrêter quiconque est soupçonné d'être ennemi de la Révolution. La reine <b>Marie-Antoinette</b> est exécutée le 16 octobre 1793. Les révolutionnaires s'éliminent aussi entre eux : <b>Danton</b> est guillotiné en avril 1794. On estime à environ <b>17 000</b> le nombre de condamnations à mort officielles, sans compter les exécutions sommaires.",
 "En juillet 1794, inquiets pour leur propre vie, des députés font arrêter Robespierre le <b>9 thermidor an II</b> (27 juillet 1794). Il est guillotiné le lendemain. C'est la fin de la Terreur.",
 K("Exécution du roi (janvier 1793), Comité de salut public, loi des suspects, puis chute de Robespierre le 9 thermidor (juillet 1794).")),
 [sTer, sL16, sTherm],
 [N("En quelle année Louis XVI est-il exécuté ?",1793,"Le 21 janvier 1793, place de la Révolution (aujourd'hui place de la Concorde).",sL16),
  Q("Quel organe devient le véritable gouvernement pendant la Terreur ?",["Le Comité de salut public","Le Directoire","Le Consulat","Le Sénat"],0,"Créé en avril 1793, il concentre le pouvoir exécutif.",W("Comité de salut public")),
  T("Qui assassine Marat en juillet 1793 ?",["Charlotte Corday","Corday"],"Charlotte Corday, proche des Girondins, est guillotinée quatre jours plus tard.",sMarat),
  Q("Quelle loi de septembre 1793 permet d'arrêter toute personne jugée hostile ?",["La loi des suspects","La loi Le Chapelier","Le Code civil","La loi du maximum"],0,"Votée le 17 septembre 1793.",W("Loi des suspects")),
  Q("Quelle reine est guillotinée le 16 octobre 1793 ?",["Marie-Antoinette","Catherine de Médicis","Joséphine de Beauharnais","Marie Leszczynska"],0,"Elle était l'épouse de Louis XVI.",sMA),
  Q("Quel révolutionnaire, rival de Robespierre, est guillotiné en avril 1794 ?",["Danton","Marat","Napoléon Bonaparte","Sieyès"],0,"Georges Danton est exécuté le 5 avril 1794.",W("Georges Jacques Danton")),
  Q("Comment appelle-t-on le jour de la chute de Robespierre ?",["Le 9 thermidor","Le 18 brumaire","Le 10 août","Le 14 juillet"],0,"9 thermidor an II, soit le 27 juillet 1794 dans le calendrier grégorien.",sTherm),
  Q("Combien de condamnations à mort officielles estime-t-on pendant la Terreur ?",["Environ 17 000","Environ 1 700","Environ 170 000","Environ 1,7 million"],0,"Environ 17 000 condamnations officielles, sans compter les exécutions sommaires et les morts en prison.",sTer),
  O("Remets ces événements dans l'ordre.",["Exécution de Louis XVI","Assassinat de Marat","Loi des suspects","Exécution de Danton","Chute de Robespierre"],"Janvier 1793, juillet 1793, septembre 1793, avril 1794, juillet 1794.",sTer),
 ]),
]

# ===================== SCIENCES : SYSTÈME SOLAIRE =====================
sSS=W("Système solaire"); sSol=W("Soleil"); sUA=W("Unité astronomique"); sPluton=W("Pluton (planète naine)")
sMer=W("Mercure (planète)"); sVen=W("Vénus (planète)"); sMars2=W("Mars (planète)"); sOly=W("Olympus Mons")
sJup=W("Jupiter (planète)"); sSat=W("Saturne (planète)"); sUra=W("Uranus (planète)"); sNep=W("Neptune (planète)")
sLune=W("Lune"); sGany=W("Ganymède (lune)"); sHal=W("Comète de Halley"); sCeinture=W("Ceinture d'astéroïdes"); sCom=W("Comète")
nasa={"label":"NASA : Solar System Exploration","url":"https://science.nasa.gov/solar-system/"}

sol = [
L("sol-1","Le Soleil et la formation du Système solaire", P(
 "Le Système solaire s'est formé il y a environ <b>4,6 milliards d'années</b> à partir de l'effondrement d'un nuage de gaz et de poussières, la <b>nébuleuse solaire</b>. Au centre est né le Soleil ; autour, un disque de matière a donné les planètes.",
 "Le <b>Soleil</b> est une étoile ordinaire, une <b>naine jaune</b>. Il concentre à lui seul environ <b>99,86 %</b> de la masse du Système solaire. Il est composé surtout d'<b>hydrogène</b> et d'<b>hélium</b> ; en son cœur, la <b>fusion nucléaire</b> transforme l'hydrogène en hélium et libère l'énergie qui nous éclaire. Sa surface atteint environ 5 500 °C.",
 "La Terre en est éloignée d'environ <b>150 millions de kilomètres</b> : c'est l'<b>unité astronomique</b> (UA). Sa lumière met environ <b>8 minutes et 20 secondes</b> pour nous parvenir.",
 "Le Système solaire compte <b>8 planètes</b>. Depuis 2006, l'Union astronomique internationale classe <b>Pluton</b> parmi les <b>planètes naines</b>.",
 K("4,6 milliards d'années, 99,86 % de la masse dans le Soleil, 150 millions de km (1 UA), 8 minutes-lumière, 8 planètes.")),
 [sSS, sSol, sUA],
 [Q("Quel âge a environ le Système solaire ?",["4,6 milliards d'années","13,8 milliards d'années","460 millions d'années","46 milliards d'années"],0,"13,8 milliards d'années, c'est l'âge de l'Univers.",sSS),
  Q("Quel type d'étoile est le Soleil ?",["Une naine jaune","Une géante rouge","Une naine blanche","Une étoile à neutrons"],0,"Une étoile de type G, en milieu de vie.",sSol),
  Q("Quelle part de la masse du Système solaire le Soleil représente-t-il ?",["Environ 99,9 %","Environ 50 %","Environ 75 %","Environ 10 %"],0,"Environ 99,86 % ; Jupiter représente l'essentiel du reste.",sSol),
  T("Quel élément chimique est le plus abondant dans le Soleil ?",["Hydrogène","l'hydrogène"],"Environ les trois quarts de sa masse, le reste étant surtout de l'hélium.",sSol),
  N("À combien de millions de km se trouve la Terre du Soleil, en moyenne ?",150,"Environ 149,6 millions de km : c'est l'unité astronomique.",sUA,tol=5,unit="millions de km"),
  N("Combien de minutes environ la lumière du Soleil met-elle pour atteindre la Terre ?",8,"Environ 8 minutes et 20 secondes.",sUA,tol=1,unit="minutes"),
  N("Combien de planètes compte le Système solaire ?",8,"Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.",sSS),
  N("En quelle année Pluton a-t-elle été reclassée en planète naine ?",2006,"Décision de l'Union astronomique internationale en août 2006.",sPluton),
  Q("Quel processus produit l'énergie du Soleil ?",["La fusion nucléaire","La fission nucléaire","La combustion","Les réactions chimiques"],0,"Des noyaux d'hydrogène fusionnent en hélium.",sSol),
 ]),
L("sol-2","Les planètes telluriques", P(
 "Les quatre planètes les plus proches du Soleil sont <b>telluriques</b> : rocheuses, petites et denses.",
 "<b>Mercure</b> est la plus proche du Soleil et la plus petite planète. Elle n'a pas de lune et fait le tour du Soleil en seulement <b>88 jours</b>.",
 "<b>Vénus</b>, presque de la taille de la Terre, est la <b>planète la plus chaude</b> (environ 460 °C) à cause d'un effet de serre extrême dû à son atmosphère de <b>dioxyde de carbone</b>. Elle tourne sur elle-même à l'envers et si lentement que son jour (243 jours terrestres) dure plus longtemps que son année (225 jours).",
 "La <b>Terre</b> est la seule planète connue à abriter de l'eau liquide en surface et la vie. <b>Mars</b>, la <b>planète rouge</b>, doit sa couleur à l'oxyde de fer (la rouille) de son sol. Elle possède le plus haut volcan du Système solaire, <b>Olympus Mons</b> (environ 22 km de haut), et deux petites lunes, <b>Phobos</b> et <b>Deimos</b>.",
 K("Mercure : la plus proche et la plus petite. Vénus : la plus chaude. Mars : rouge, Olympus Mons, Phobos et Deimos.")),
 [sMer, sVen, sMars2],
 [O("Range ces planètes de la plus proche à la plus éloignée du Soleil.",["Mercure","Vénus","Terre","Mars"],"Mercure, Vénus, Terre, Mars.",sSS,hint="De la plus proche du Soleil (en haut) à la plus éloignée (en bas)."),
  Q("Quelle est la planète la plus chaude du Système solaire ?",["Vénus","Mercure","Mars","Jupiter"],0,"Plus chaude que Mercure, pourtant plus proche du Soleil, à cause de son effet de serre.",sVen),
  T("Quelle est la plus petite planète du Système solaire ?",["Mercure"],"Mercure est à peine plus grande que la Lune.",sMer),
  N("En combien de jours Mercure fait-elle le tour du Soleil ?",88,"Environ 88 jours terrestres.",sMer,tol=2,unit="jours"),
  Q("Quel gaz compose surtout l'atmosphère de Vénus ?",["Le dioxyde de carbone","L'oxygène","L'azote","L'hélium"],0,"Environ 96 % de CO₂.",sVen),
  Q("Pourquoi Mars est-elle rouge ?",["À cause de l'oxyde de fer de son sol","À cause de volcans en éruption","À cause de son atmosphère de méthane","À cause de sa température"],0,"Sa poussière est riche en oxyde de fer.",sMars2),
  T("Comment s'appelle le plus haut volcan du Système solaire, sur Mars ?",["Olympus Mons","Olympus"],"Il culmine à environ 22 km au-dessus de la plaine.",sOly),
  Q("Quelles sont les deux lunes de Mars ?",["Phobos et Deimos","Io et Europe","Titan et Rhéa","Triton et Néréide"],0,"Deux petits corps irréguliers.",sMars2),
  Q("Sur Vénus, qu'est-ce qui est vrai ?",["Un jour dure plus longtemps qu'une année","Il y a des océans","Elle a deux lunes","C'est la plus grosse planète tellurique"],0,"Jour sidéral de 243 jours contre une année de 225 jours.",sVen),
 ]),
L("sol-3","Les géantes gazeuses et glacées", P(
 "Au-delà de Mars se trouvent quatre planètes géantes. <b>Jupiter</b> et <b>Saturne</b> sont des <b>géantes gazeuses</b>, faites surtout d'hydrogène et d'hélium. <b>Uranus</b> et <b>Neptune</b> sont des <b>géantes glacées</b>, riches en eau, ammoniac et méthane.",
 "<b>Jupiter</b> est la plus grande planète : plus de deux fois plus massive que toutes les autres réunies. Elle est célèbre pour la <b>Grande Tache rouge</b>, une tempête plus large que la Terre observée depuis des siècles.",
 "<b>Saturne</b> est connue pour ses <b>anneaux</b> spectaculaires, faits de glace et de roches. Elle est si peu dense qu'elle pourrait flotter sur l'eau (densité d'environ 0,7).",
 "<b>Uranus</b>, découverte en <b>1781</b> par <b>William Herschel</b>, est couchée sur le côté : son axe est incliné d'environ 98°. <b>Neptune</b> a été découverte en <b>1846</b> grâce aux calculs du Français <b>Urbain Le Verrier</b>, avant même d'être observée. On y mesure les vents les plus rapides du Système solaire, plus de 2 000 km/h.",
 K("Jupiter : la plus grande, Grande Tache rouge. Saturne : anneaux, flotterait. Uranus : couchée, Herschel 1781. Neptune : trouvée par le calcul, Le Verrier 1846.")),
 [sJup, sSat, sUra, sNep],
 [T("Quelle est la plus grande planète du Système solaire ?",["Jupiter"],"Son diamètre fait environ 11 fois celui de la Terre.",sJup),
  Q("Qu'est-ce que la Grande Tache rouge de Jupiter ?",["Une tempête géante","Un volcan","Un cratère d'impact","Une lune"],0,"Un anticyclone plus large que la Terre.",sJup),
  Q("Quelle planète pourrait, en théorie, flotter sur l'eau ?",["Saturne","Jupiter","Neptune","Mars"],0,"Sa densité moyenne est d'environ 0,69, inférieure à celle de l'eau.",sSat),
  Q("Quelles planètes sont des géantes glacées ?",["Uranus et Neptune","Jupiter et Saturne","Mars et Vénus","Saturne et Uranus"],0,"Elles contiennent beaucoup d'eau, d'ammoniac et de méthane.",sSS),
  N("En quelle année William Herschel découvre-t-il Uranus ?",1781,"Première planète découverte au télescope.",sUra),
  T("Quel astronome français a prédit par le calcul la position de Neptune ?",["Le Verrier","Urbain Le Verrier","Leverrier"],"Johann Galle l'observe à Berlin en 1846 grâce à ses calculs.",sNep),
  Q("Quelle planète est « couchée » sur le côté (axe incliné d'environ 98°) ?",["Uranus","Neptune","Saturne","Jupiter"],0,"Ses pôles font face au Soleil à tour de rôle.",sUra),
  Q("Sur quelle planète souffle-t-on les vents les plus rapides du Système solaire ?",["Neptune","Jupiter","Vénus","Terre"],0,"Plus de 2 000 km/h.",sNep),
  O("Range ces géantes de la plus proche à la plus éloignée du Soleil.",["Jupiter","Saturne","Uranus","Neptune"],"Jupiter, Saturne, Uranus, Neptune.",sSS,hint="De la plus proche du Soleil (en haut) à la plus éloignée (en bas)."),
 ]),
L("sol-4","Lunes, astéroïdes et comètes", P(
 "La <b>Lune</b> est le seul satellite naturel de la Terre, à environ <b>384 000 km</b>. Des humains y ont marché pour la première fois en <b>1969</b> (mission <b>Apollo 11</b>).",
 "D'autres planètes ont des lunes remarquables : <b>Ganymède</b> (Jupiter) est la plus grande lune du Système solaire, plus grande que Mercure ; <b>Titan</b> (Saturne) possède une atmosphère épaisse ; <b>Europe</b> (Jupiter) cache un océan sous sa glace ; <b>Io</b> (Jupiter) est le corps le plus volcanique connu.",
 "Entre Mars et Jupiter s'étend la <b>ceinture d'astéroïdes</b>, où se trouve la planète naine <b>Cérès</b>. Au-delà de Neptune, la <b>ceinture de Kuiper</b> abrite Pluton et d'autres corps glacés.",
 "Les <b>comètes</b> sont des boules de glace et de poussière. En s'approchant du Soleil, elles dégagent une chevelure et une queue qui pointe toujours à l'opposé du Soleil. La plus célèbre, la <b>comète de Halley</b>, revient environ tous les <b>76 ans</b> : vue en 1986, elle reviendra en 2061.",
 K("Lune à 384 000 km, Apollo 11 en 1969. Ganymède : plus grande lune. Ceinture d'astéroïdes entre Mars et Jupiter. Halley : environ 76 ans.")),
 [sLune, sCeinture, sCom, sHal],
 [Q("À quelle distance moyenne la Lune se trouve-t-elle de la Terre ?",["Environ 384 000 km","Environ 38 400 km","Environ 3,8 millions de km","Environ 150 millions de km"],0,"Environ 384 400 km en moyenne.",sLune),
  N("En quelle année l'être humain marche-t-il pour la première fois sur la Lune ?",1969,"Neil Armstrong et Buzz Aldrin, mission Apollo 11, juillet 1969.",W("Apollo 11")),
  Q("Quelle est la plus grande lune du Système solaire ?",["Ganymède","Titan","La Lune","Europe"],0,"Ganymède, satellite de Jupiter, dépasse Mercure en diamètre.",sGany),
  Q("Quelle lune de Saturne possède une atmosphère épaisse ?",["Titan","Phobos","Io","Callisto"],0,"Son atmosphère est surtout composée d'azote.",W("Titan (lune)")),
  Q("Où se trouve la ceinture principale d'astéroïdes ?",["Entre Mars et Jupiter","Entre la Terre et Mars","Au-delà de Neptune","Entre Vénus et la Terre"],0,"Elle contient notamment la planète naine Cérès.",sCeinture),
  Q("Dans quelle direction pointe la queue d'une comète ?",["À l'opposé du Soleil","Vers le Soleil","Dans le sens de son déplacement","Vers la Terre"],0,"Elle est poussée par le vent solaire et la pression du rayonnement.",sCom),
  N("Tous les combien d'années environ revient la comète de Halley ?",76,"Sa période est d'environ 75-76 ans.",sHal,tol=2,unit="ans"),
  T("Quelle planète naine se trouve dans la ceinture d'astéroïdes ?",["Cérès","Ceres"],"Cérès est le plus gros objet de la ceinture.",W("Cérès (planète naine)")),
  Q("Quelle lune de Jupiter est le corps le plus volcanique connu ?",["Io","Ganymède","Europe","Callisto"],0,"Les marées de Jupiter chauffent son intérieur.",W("Io (lune)")),
 ]),
]

# ===================== ARTS : IMPRESSIONNISME =====================
sImp=W("Impressionnisme"); sExpo=W("Première exposition des peintres impressionnistes"); sRef=W("Salon des refusés")
sISL=W("Impression, soleil levant"); sMon=W("Claude Monet"); sMor=W("Berthe Morisot"); sDeg=W("Edgar Degas")
sRen=W("Pierre-Auguste Renoir"); sPis=W("Camille Pissarro"); sCai=W("Gustave Caillebotte"); sPost=W("Postimpressionnisme")
cult={"label":"Ministère de la Culture : la première exposition (1874)","url":"https://www.culture.gouv.fr/Thematiques/Musees/Les-musees-en-France/Les-collections-des-musees-de-France/Decouvrir-les-collections/Les-huit-expositions-impressionnistes-1874-1886/1874-Premiere-exposition"}
orsay={"label":"Musée d'Orsay","url":"https://www.musee-orsay.fr/"}

imp = [
L("imp-1","Naissance du mouvement : du Salon des refusés à 1874", P(
 "Au XIXᵉ siècle, un peintre se fait connaître en exposant au <b>Salon</b> officiel, dont le jury favorise la peinture académique. En <b>1863</b>, tant d'œuvres sont refusées que <b>Napoléon III</b> autorise un <b>Salon des refusés</b>. On y voit <i>Le Déjeuner sur l'herbe</i> d'<b>Édouard Manet</b>, qui fait scandale.",
 "De jeunes peintres (Monet, Renoir, Degas, Pissarro, Sisley, Morisot, Cézanne…) décident d'exposer sans passer par le jury. Le <b>15 avril 1874</b>, ils ouvrent leur propre exposition dans l'ancien atelier du photographe <b>Nadar</b>, boulevard des Capucines à Paris.",
 "Parmi les toiles figure <i>Impression, soleil levant</i> de <b>Claude Monet</b>, une vue du port du <b>Havre</b>. Le critique <b>Louis Leroy</b>, dans le journal satirique <i>Le Charivari</i>, se moque des exposants en les appelant « impressionnistes ». Le nom reste.",
 "Le groupe organise <b>huit expositions</b> de 1874 à 1886.",
 K("1863 : Salon des refusés. 1874 : première exposition chez Nadar. Le nom vient d'Impression, soleil levant de Monet, via une moquerie de Louis Leroy.")),
 [sImp, sRef, cult, sISL],
 [N("En quelle année se tient le Salon des refusés ?",1863,"Autorisé par Napoléon III en 1863.",sRef),
  Q("Quelle œuvre de Manet fait scandale au Salon des refusés ?",["Le Déjeuner sur l'herbe","Olympia","Le Fifre","Un bar aux Folies Bergère"],0,"Une femme nue entourée d'hommes habillés choque le public.",sRef),
  N("En quelle année a lieu la première exposition impressionniste ?",1874,"Du 15 avril au 15 mai 1874.",cult),
  Q("Chez qui se tient la première exposition impressionniste ?",["Dans l'ancien atelier du photographe Nadar","Au Louvre","Au Salon officiel","Chez Manet"],0,"Au 35, boulevard des Capucines, à Paris.",cult),
  Q("Quel tableau a donné son nom au mouvement ?",["Impression, soleil levant","Les Nymphéas","Le Déjeuner sur l'herbe","La Classe de danse"],0,"Une œuvre de Claude Monet.",sISL),
  T("Qui a peint Impression, soleil levant ?",["Monet","Claude Monet"],"Claude Monet, en 1872.",sISL),
  Q("Quel port est représenté dans Impression, soleil levant ?",["Le Havre","Marseille","Honfleur","Brest"],0,"Monet a grandi au Havre.",sISL),
  Q("Qui a employé le mot « impressionnistes » pour se moquer du groupe ?",["Le critique Louis Leroy","Napoléon III","Émile Zola","Charles Baudelaire"],0,"Dans Le Charivari, le 25 avril 1874.",sISL),
  N("Combien d'expositions impressionnistes ont eu lieu entre 1874 et 1886 ?",8,"Huit expositions de groupe.",sImp),
 ]),
L("imp-2","Les grands peintres impressionnistes", P(
 "<b>Claude Monet</b> (1840-1926) est la figure centrale. Installé à <b>Giverny</b>, il y peint pendant des années son jardin et ses <b>Nymphéas</b>.",
 "<b>Pierre-Auguste Renoir</b> aime les scènes de fête et de vie parisienne, comme le <i>Bal du moulin de la Galette</i> (1876). <b>Edgar Degas</b> est célèbre pour ses <b>danseuses</b> de l'Opéra, saisies en répétition ou en coulisses.",
 "<b>Berthe Morisot</b> est la seule femme à exposer lors de la première exposition de 1874 ; elle peint l'intimité familiale, comme <i>Le Berceau</i>. L'Américaine <b>Mary Cassatt</b> rejoint le groupe plus tard.",
 "<b>Camille Pissarro</b>, aîné bienveillant du groupe, est le seul à avoir participé aux <b>huit expositions</b>. <b>Alfred Sisley</b> peint surtout des paysages d'Île-de-France. <b>Gustave Caillebotte</b>, peintre et riche collectionneur, soutient ses amis et peint <i>Les Raboteurs de parquet</i>.",
 "<b>Édouard Manet</b>, souvent associé au groupe, n'a pourtant jamais exposé avec eux.",
 K("Monet : Giverny, Nymphéas. Renoir : Moulin de la Galette. Degas : danseuses. Morisot : seule femme en 1874. Pissarro : présent aux huit expositions.")),
 [sMon, sRen, sDeg, sMor, sPis],
 [Q("Quel peintre est célèbre pour ses danseuses ?",["Edgar Degas","Claude Monet","Alfred Sisley","Camille Pissarro"],0,"Il a consacré des centaines d'œuvres aux danseuses de l'Opéra.",sDeg),
  T("Dans quel village Monet a-t-il peint ses Nymphéas ?",["Giverny"],"Dans l'Eure, où se trouvent sa maison et son jardin.",sMon),
  Q("Qui a peint le Bal du moulin de la Galette (1876) ?",["Renoir","Degas","Manet","Caillebotte"],0,"Pierre-Auguste Renoir ; le tableau est au musée d'Orsay.",sRen),
  Q("Quelle femme peintre a exposé dès la première exposition de 1874 ?",["Berthe Morisot","Mary Cassatt","Camille Claudel","Rosa Bonheur"],0,"Elle était la seule femme parmi les exposants.",sMor),
  Q("Quel peintre a participé aux huit expositions impressionnistes ?",["Camille Pissarro","Claude Monet","Édouard Manet","Paul Cézanne"],0,"Le seul à les avoir toutes faites.",sPis),
  Q("Quel peintre proche du groupe n'a jamais exposé avec les impressionnistes ?",["Édouard Manet","Alfred Sisley","Berthe Morisot","Edgar Degas"],0,"Manet voulait réussir au Salon officiel.",W("Édouard Manet")),
  Q("Qui a peint Les Raboteurs de parquet ?",["Gustave Caillebotte","Edgar Degas","Renoir","Pissarro"],0,"Caillebotte était aussi un grand collectionneur de ses amis.",sCai),
  N("En quelle année meurt Claude Monet ?",1926,"Il meurt à Giverny le 5 décembre 1926.",sMon),
  Q("De quelle nationalité est Mary Cassatt ?",["Américaine","Anglaise","Belge","Suisse"],0,"Née en Pennsylvanie, elle vit surtout en France.",W("Mary Cassatt")),
 ]),
L("imp-3","Techniques : la lumière, le plein air, la touche", P(
 "Les impressionnistes veulent saisir une <b>impression</b> fugitive : l'effet de la <b>lumière</b> à un instant donné. Ils peignent souvent <b>en plein air</b>, face au motif, plutôt qu'en atelier.",
 "Deux inventions les aident : le <b>tube de peinture</b> souple, breveté en 1841 par l'Américain John Goffe Rand, qui permet d'emporter ses couleurs, et le <b>chemin de fer</b>, qui mène vite aux bords de Seine ou à la mer.",
 "Leur touche est <b>rapide et fragmentée</b> : de petites touches de couleurs pures sont posées côte à côte, et c'est l'œil du spectateur qui les mélange à distance. Ils utilisent peu le noir et peignent des <b>ombres colorées</b> (bleues, violettes).",
 "Pour montrer que la lumière change tout, Monet peint le même sujet à différentes heures : ce sont les <b>séries</b>, comme les <i>Meules</i>, les <i>Peupliers</i> ou les <i>Cathédrales de Rouen</i>. Leurs sujets sont modernes : loisirs, cafés, gares (<i>La Gare Saint-Lazare</i> de Monet, 1877).",
 K("Plein air, lumière de l'instant, touches juxtaposées, ombres colorées, séries. Le tube de peinture (1841) rend le plein air pratique.")),
 [sImp, W("John Goffe Rand"), sMon],
 [T("Comment appelle-t-on le fait de peindre dehors, face au motif ?",["Plein air","peinture en plein air","en plein air"],"Les impressionnistes peignent souvent sur le motif.",sImp),
  Q("Quelle invention a facilité la peinture en plein air ?",["Le tube de peinture souple","La photographie couleur","L'ampoule électrique","Le pinceau en nylon"],0,"Breveté en 1841 par John Goffe Rand.",W("John Goffe Rand")),
  N("En quelle année le tube de peinture souple est-il breveté ?",1841,"Par le peintre américain John Goffe Rand.",W("John Goffe Rand")),
  Q("Comment les impressionnistes peignent-ils souvent les ombres ?",["Avec des couleurs, comme le bleu ou le violet","En noir pur","En gris uniforme","Ils ne peignent pas d'ombres"],0,"Ils évitent le noir.",sImp),
  Q("Quelle série Monet a-t-il consacrée à un monument normand ?",["Les Cathédrales de Rouen","Les Tours de Bayeux","Le Mont-Saint-Michel","Les Falaises d'Étretat"],0,"Plus de trente vues de la façade à différentes heures.",W("Série des Cathédrales de Rouen")),
  Q("Quelle gare parisienne Monet a-t-il peinte en série en 1877 ?",["La gare Saint-Lazare","La gare de Lyon","La gare du Nord","La gare d'Orsay"],0,"Il obtient l'autorisation de peindre dans la gare.",sMon),
  Q("Pourquoi Monet peint-il plusieurs fois le même sujet ?",["Pour montrer les changements de lumière","Pour vendre plus de copies","Parce que le Salon l'exige","Pour apprendre la perspective"],0,"Chaque toile capte une heure et une météo différentes.",sMon),
  Q("Comment se fait le mélange des couleurs dans une toile impressionniste ?",["Dans l'œil du spectateur, à distance","Longuement sur la palette","Avec de l'eau","Par superposition de vernis"],0,"Les touches pures juxtaposées se mélangent optiquement.",sImp),
 ]),
L("imp-4","Héritage : post-impressionnisme et au-delà", P(
 "Dans les années 1880, des peintres partent de l'impressionnisme pour aller ailleurs : on les appelle <b>post-impressionnistes</b>.",
 "<b>Georges Seurat</b> pousse la touche divisée jusqu'au <b>pointillisme</b>, avec <i>Un dimanche après-midi à l'Île de la Grande Jatte</i>. <b>Paul Cézanne</b> construit ses paysages (comme la <b>montagne Sainte-Victoire</b>) avec des formes géométriques ; il est souvent présenté comme un père de l'art moderne.",
 "<b>Vincent van Gogh</b> utilise la couleur et la touche pour exprimer ses émotions (<i>La Nuit étoilée</i>, 1889). <b>Paul Gauguin</b> part pour <b>Tahiti</b> et peint en grands aplats de couleurs vives.",
 "Ces recherches ouvrent la voie au <b>fauvisme</b> de Matisse (1905) et au <b>cubisme</b> de Picasso et Braque. Aujourd'hui, la plus grande collection impressionniste au monde se trouve au <b>musée d'Orsay</b>, ouvert en <b>1986</b> dans une ancienne gare. Les grands <i>Nymphéas</i> de Monet sont exposés au <b>musée de l'Orangerie</b>.",
 K("Seurat : pointillisme. Cézanne : Sainte-Victoire. Van Gogh : Nuit étoilée. Gauguin : Tahiti. Orsay : ancienne gare, ouvert en 1986.")),
 [sPost, W("Musée d'Orsay"), orsay],
 [T("Quel peintre est associé au pointillisme ?",["Seurat","Georges Seurat"],"Avec Paul Signac.",W("Pointillisme")),
  Q("Quelle montagne Cézanne a-t-il peinte des dizaines de fois ?",["La montagne Sainte-Victoire","Le mont Blanc","Le mont Ventoux","Le puy de Dôme"],0,"Près d'Aix-en-Provence, sa ville natale.",W("Paul Cézanne")),
  Q("Qui a peint La Nuit étoilée (1889) ?",["Vincent van Gogh","Paul Gauguin","Claude Monet","Georges Seurat"],0,"Peinte à Saint-Rémy-de-Provence.",W("La Nuit étoilée")),
  T("Sur quelle île du Pacifique Gauguin est-il parti peindre ?",["Tahiti"],"Il s'y installe en 1891.",W("Paul Gauguin")),
  Q("Quel musée parisien abrite la plus grande collection impressionniste ?",["Le musée d'Orsay","Le Louvre","Le Centre Pompidou","Le musée Rodin"],0,"Il est installé dans l'ancienne gare d'Orsay.",W("Musée d'Orsay")),
  N("En quelle année le musée d'Orsay ouvre-t-il ?",1986,"Inauguré en décembre 1986.",W("Musée d'Orsay")),
  Q("Quel musée expose les grands Nymphéas de Monet ?",["Le musée de l'Orangerie","Le musée Marmottan","Le Louvre","Le Petit Palais"],0,"Dans deux salles ovales conçues avec Monet.",W("Musée de l'Orangerie")),
  Q("Quel mouvement, lancé par Matisse en 1905, suit le post-impressionnisme ?",["Le fauvisme","Le romantisme","Le baroque","Le néoclassicisme"],0,"Couleurs pures et violentes.",W("Fauvisme")),
  O("Remets dans l'ordre chronologique.",["Salon des refusés","Première exposition impressionniste","La Nuit étoilée de Van Gogh","Naissance du fauvisme","Ouverture du musée d'Orsay"],"1863, 1874, 1889, 1905, 1986.",sImp),
 ]),
]

IMAGES = {
 "rev-1":[IMG("Révolution française. Ancien Régime. Caricature sur les Trois-Ordres Le Tiers-Etat portant sur son dos le Clergé et la, G.23830.jpg","Caricature de 1789 : le tiers état porte sur son dos le clergé et la noblesse. Gravure anonyme, musée Carnavalet.","CC0")],
 "rev-2":[IMG("Le Serment du Jeu de paume.jpg","Le Serment du Jeu de paume, Jacques-Louis David, 1791 (dessin)."),
          IMG("Anonymous - Prise de la Bastille.jpg","La Prise de la Bastille, 14 juillet 1789. Peintre anonyme, fin du XVIIIᵉ siècle.")],
 "rev-3":[IMG("Valmy Battle painting.jpg","La Bataille de Valmy, Horace Vernet, 1826.")],
 "rev-4":[IMG("Death of Marat by David.jpg","La Mort de Marat, Jacques-Louis David, 1793.")],
 "imp-1":[IMG("Monet - Impression, Sunrise.jpg","Impression, soleil levant, Claude Monet, 1872. Le tableau qui a donné son nom au mouvement."),
          IMG("Edouard Manet - Luncheon on the Grass - Google Art Project.jpg","Le Déjeuner sur l'herbe, Édouard Manet, 1863. Le scandale du Salon des refusés.")],
 "imp-2":[IMG("Pierre-Auguste Renoir, Le Moulin de la Galette.jpg","Bal du moulin de la Galette, Pierre-Auguste Renoir, 1876.")],
 "imp-3":[IMG("Claude Monet - The Saint-Lazare Station - Google Art Project.jpg","La Gare Saint-Lazare, Claude Monet, 1877 : fumée, vapeur et lumière.")],
 "imp-4":[IMG("VanGogh-starry night ballance1.jpg","La Nuit étoilée, Vincent van Gogh, 1889.")],
}
IMAGES.update({
 "sol-1":[IMG("The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg","Le Soleil vu en ultraviolet par l'observatoire SDO de la NASA, 2010.")],
 "sol-2":[IMG("Venus-real color.jpg","Vénus et son épaisse couche de nuages, photographiée par la sonde Mariner 10 (NASA), 1974."),
          IMG("OSIRIS Mars in true color.png","Mars en couleurs réelles, photographiée par la sonde Rosetta, 2007.")],
 "sol-3":[IMG("Hubble Images Jupiter in Support of the New Horizons Flyby (2007-11-2071).jpg","Jupiter et sa Grande Tache rouge, vue par le télescope Hubble, 2007."),
          IMG("Saturn during Equinox.jpg","Saturne et ses anneaux, photographiée par la sonde Cassini (NASA), 2008.")],
 "sol-4":[IMG("Aldrin Apollo 11.jpg","Buzz Aldrin sur la Lune, photographié par Neil Armstrong, mission Apollo 11, juillet 1969."),
          IMG("Lspn comet halley.jpg","La comète de Halley lors de son passage de 1986.")],
})
IMAGES.update(NAP_IMG); [IMAGES.update(d) for d in (DEB_IMG, NV_IMG, HIT_IMG, KUB_IMG, SPI_IMG, CHA_IMG, KUR_IMG, COP_IMG, SCO_IMG, TAR_IMG, NOL_IMG, MIY_IMG, ROME_IMG, MA_IMG, REN_IMG, GM_IMG, GF_IMG, DEC_IMG, UE_IMG, INV_IMG, TP_IMG, DAR_IMG, DINO_IMG, CM_IMG, FM_IMG, REG_IMG, TC_IMG, ROM_IMG, POE_IMG, RI_IMG, PIC_IMG, MUS1_IMG, MUS2_IMG, MUS3_IMG, MUS4_IMG, ECO_IMG, GUERRES_IMG, HIST3_IMG, POL_IMG, ANEC_IMG, AUT1_IMG, AUT2_IMG, SEPT_IMG, SOCIO_IMG, AUT3_IMG, AUT4_IMG, SOCIO2_IMG)]; IMAGES.update(WW_IMG); IMAGES.update(EG_IMG); IMAGES.update(HB_IMG); IMAGES.update(LIT_IMG); IMAGES.update(MYTH_IMG); IMAGES.update(GEO_IMG)
for le in rev+imp+sol+nap+myth+geo+ww+eg+hb+lit+debuts+nv+hit+kub+spi+cha+kur+cop+sco+tar+nol+miy+rome+ma+ren+gm+gf+dec+ue+inv+tp+dar+dino+cm+fm+reg+tc+rom+poe+ri+pic+bach+moz+bee+viv+cho+tch+deb+ope+roc+btl+stn+que+pfl+mj+piaf+brel+brassens+gainsbourg+ecn+ecm+ecc+ecb+ecw+ecf+gb1+fp1+gb2+pac+gre+rin+inst+dg+pom+vge+mit+chi+sar+hol+mac+d14+d39+leg+ins+hugo+moliere+zola+flaubert+maupassant+verne+camus+shakespeare+sept+durkheim+weber+tocqueville+bourdieu+goffman+becker+elias+balzac+proust+baudelaire+racine+dumas+voltaire+hugo_poete+montaigne+rousseau+stendhal+rimbaud+marx_socio+simmel+aron+levistrauss+foucault:
    if le["id"] in IMAGES: le["images"]=IMAGES[le["id"]]

apply_hard(rev+ww+gm)
content = {
 "version": 18,
 "settings": {"passRatio": 0.8, "retryDelayMinutes": 1},
 "chapters": [
  {"id":"histoire","title":"Histoire","emoji":"📜","description":"De l'Égypte des pharaons à la révolution industrielle, jusqu'en 1914.","themes":[
    {"id":"egypte","title":"L'Égypte antique","emoji":"🏺","bonus":20,"description":"Trois mille ans de pharaons, de pyramides et de dieux, jusqu'au déchiffrement des hiéroglyphes.","lessons":eg},
    {"id":"grece-antique","title":"La Grèce antique","emoji":"🦉","bonus":20,"description":"Cités, démocratie athénienne, Sparte, philosophes et Alexandre le Grand.","lessons":gre},
    {"id":"rome","title":"La Rome antique","emoji":"🏛️","bonus":20,"description":"De Romulus à la chute de l'Empire : mille ans d'histoire romaine.","lessons":rome},
    {"id":"moyen-age","title":"Le Moyen Âge","emoji":"🏰","bonus":20,"description":"Clovis, Charlemagne, châteaux forts, croisades et Jeanne d'Arc.","lessons":ma},
    {"id":"renaissance-decouvertes","title":"Renaissance et grandes découvertes","emoji":"⛵","bonus":20,"description":"Gutenberg, Colomb, Magellan, les conquistadors et la Réforme.","lessons":ren},
    {"id":"revolution","title":"La Révolution française","emoji":"⚔️","bonus":20,"description":"De la crise de 1788 à la chute de Robespierre : comment la France passe de la monarchie absolue à la République.","lessons":rev},
    {"id":"napoleon","title":"Napoléon et l'Empire","emoji":"🦅","bonus":20,"description":"De la Corse à Sainte-Hélène : l'ascension et la chute de Napoléon Bonaparte.","lessons":nap},
    {"id":"revolution-industrielle","title":"La révolution industrielle","emoji":"🏭","bonus":20,"description":"Vapeur, charbon, rail et usines : le monde se transforme au XIXᵉ siècle.","lessons":rin}]},
  {"id":"geopolitique","title":"Géopolitique","emoji":"🌐","description":"Le monde de 1914 à nos jours : guerres, blocs et construction européenne.","themes":[
    {"id":"premiere-guerre","title":"La Première Guerre mondiale","emoji":"🎖️","bonus":20,"description":"De Sarajevo au traité de Versailles : la guerre qui a fait basculer le XXᵉ siècle.","lessons":ww,"group":"Guerres mondiales"},
    {"id":"14-18-batailles","title":"14-18 : les grandes batailles","emoji":"💥","bonus":20,"description":"De la Marne à l'offensive des Cent-Jours, année par année.","lessons":gb1,"group":"Guerres mondiales"},
    {"id":"14-18-hommes","title":"14-18 : soldats, armes et figures","emoji":"🎖️","bonus":20,"description":"La vie des poilus, les armes nouvelles, Clemenceau, Foch, Wilson et l'après-guerre.","lessons":fp1,"group":"Guerres mondiales"},
    {"id":"seconde-guerre","title":"La Seconde Guerre mondiale","emoji":"🪖","bonus":20,"description":"De l'invasion de la Pologne à Hiroshima : la guerre la plus meurtrière de l'Histoire.","lessons":gm,"group":"Guerres mondiales"},
    {"id":"39-45-batailles","title":"39-45 : les grandes batailles","emoji":"✈️","bonus":20,"description":"Dunkerque, Stalingrad, l'Atlantique, Bastogne : les combats décisifs.","lessons":gb2,"group":"Guerres mondiales"},
    {"id":"guerre-pacifique","title":"39-45 : la guerre du Pacifique","emoji":"🌊","bonus":20,"description":"De Pearl Harbor à Hiroshima : la guerre contre le Japon.","lessons":pac,"group":"Guerres mondiales"},
    {"id":"guerre-froide","title":"La guerre froide","emoji":"🧱","bonus":20,"description":"États-Unis contre URSS : Berlin, Cuba, la Lune, jusqu'à la chute de l'URSS.","lessons":gf,"group":"Après 1945"},
    {"id":"decolonisation","title":"La décolonisation","emoji":"🌍","bonus":20,"description":"Gandhi, l'Indochine, l'Algérie et les indépendances africaines.","lessons":dec,"group":"Après 1945"},
    {"id":"construction-europeenne","title":"La construction européenne","emoji":"🇪🇺","bonus":20,"description":"De la déclaration Schuman à l'Union à 27 : comment l'Europe s'est unie.","lessons":ue,"group":"Après 1945"},
    {"id":"11-septembre","title":"Le 11 Septembre et ses suites","emoji":"🗽","bonus":20,"description":"Les attentats de 2001, puis l'Afghanistan, l'Irak et la traque de Ben Laden.","lessons":sept,"group":"Après 1945"}]},
  {"id":"sciences","title":"Sciences","emoji":"🔬","description":"L'Univers, le vivant, la matière et les inventions.","themes":[
    {"id":"systeme-solaire","title":"Le Système solaire","emoji":"🪐","bonus":20,"description":"Le Soleil, les huit planètes et tout ce qui gravite autour.","lessons":sol},
    {"id":"corps-humain","title":"Le corps humain","emoji":"🫀","bonus":20,"description":"Os, muscles, cœur, cerveau et digestion : la machine que l'on habite.","lessons":hb},
    {"id":"inventions","title":"Les grandes inventions","emoji":"💡","bonus":20,"description":"De la roue au smartphone : les inventions qui ont changé le monde.","lessons":inv},
    {"id":"tableau-periodique","title":"Le tableau périodique","emoji":"⚗️","bonus":20,"description":"Atomes, éléments et familles : la carte de toute la matière.","lessons":tp},
    {"id":"darwin","title":"Darwin et l'évolution","emoji":"🐢","bonus":20,"description":"Du voyage du Beagle à l'ADN : comment les espèces se transforment.","lessons":dar},
    {"id":"dinosaures","title":"Les dinosaures","emoji":"🦕","bonus":20,"description":"Du Trias à l'astéroïde : plus de 160 millions d'années de règne.","lessons":dino}]},
  {"id":"geographie","title":"Géographie","emoji":"🗺️","description":"Pays, capitales, fleuves, montagnes et régions.","themes":[
    {"id":"capitales-europe","title":"Pays et capitales d'Europe","emoji":"🗺️","bonus":20,"description":"Quatre tours d'Europe pour ne plus confondre Riga et Vilnius, ni Slovénie et Slovaquie.","lessons":geo},
    {"id":"capitales-monde","title":"Capitales du monde","emoji":"🌏","bonus":20,"description":"Asie, Moyen-Orient, Afrique, Amériques et Océanie, avec tous les pièges.","lessons":cm},
    {"id":"fleuves-montagnes","title":"Fleuves et montagnes","emoji":"🏔️","bonus":20,"description":"Du Nil à l'Everest, de la Loire au mont Blanc.","lessons":fm},
    {"id":"regions-france","title":"Les régions de France","emoji":"🇫🇷","bonus":20,"description":"Les 18 régions, leurs chefs-lieux et ce qui les rend célèbres.","lessons":reg}]},
  {"id":"litterature","title":"Littérature","emoji":"📖","description":"Mythes, théâtre, romans et poésie.","themes":[
    {"id":"hugo","title":"Victor Hugo","emoji":"🖋️","bonus":20,"description":"Notre-Dame de Paris, Les Misérables, Hernani et Les Contemplations.","lessons":hugo+hugo_poete,"group":"Par auteur"},
    {"id":"moliere","title":"Molière","emoji":"🎭","bonus":20,"description":"Tartuffe, Dom Juan, Le Misanthrope, L'Avare et Le Malade imaginaire.","lessons":moliere,"group":"Par auteur"},
    {"id":"zola","title":"Émile Zola","emoji":"⛏️","bonus":20,"description":"Les Rougon-Macquart, Germinal et « J'accuse...! ».","lessons":zola,"group":"Par auteur"},
    {"id":"flaubert","title":"Gustave Flaubert","emoji":"🦜","bonus":20,"description":"Madame Bovary, Salammbô, L'Éducation sentimentale et Un cœur simple.","lessons":flaubert,"group":"Par auteur"},
    {"id":"maupassant","title":"Guy de Maupassant","emoji":"🚃","bonus":20,"description":"Boule de suif, La Parure, Le Horla et Bel-Ami.","lessons":maupassant,"group":"Par auteur"},
    {"id":"jules-verne","title":"Jules Verne","emoji":"🚀","bonus":20,"description":"Voyage au centre de la Terre, Vingt mille lieues sous les mers, Le Tour du monde en 80 jours.","lessons":verne,"group":"Par auteur"},
    {"id":"camus","title":"Albert Camus","emoji":"☀️","bonus":20,"description":"L'Étranger, Le Mythe de Sisyphe, La Peste et le Nobel.","lessons":camus,"group":"Par auteur"},
    {"id":"shakespeare","title":"William Shakespeare","emoji":"💀","bonus":20,"description":"Roméo et Juliette, Hamlet, Macbeth, Othello et La Tempête.","lessons":shakespeare,"group":"Par auteur"},
    {"id":"balzac","title":"Honoré de Balzac","emoji":"☕","bonus":20,"description":"La Comédie humaine : Le Père Goriot, Eugénie Grandet, La Peau de chagrin, Illusions perdues.","lessons":balzac,"group":"Par auteur"},
    {"id":"proust","title":"Marcel Proust","emoji":"🧁","bonus":20,"description":"À la recherche du temps perdu, de la madeleine au Temps retrouvé.","lessons":proust,"group":"Par auteur"},
    {"id":"baudelaire","title":"Charles Baudelaire","emoji":"🥀","bonus":20,"description":"Les Fleurs du mal, Le Spleen de Paris et l'invention de la modernité.","lessons":baudelaire,"group":"Par auteur"},
    {"id":"racine","title":"Jean Racine","emoji":"👑","bonus":20,"description":"Andromaque, Britannicus, Bérénice et Phèdre.","lessons":racine,"group":"Par auteur"},
    {"id":"dumas","title":"Alexandre Dumas","emoji":"⚔️","bonus":20,"description":"Les Trois Mousquetaires et Le Comte de Monte-Cristo.","lessons":dumas,"group":"Par auteur"},
    {"id":"voltaire","title":"Voltaire","emoji":"🪶","bonus":20,"description":"Candide, l'affaire Calas et le combat pour la tolérance.","lessons":voltaire,"group":"Par auteur"},
    {"id":"montaigne","title":"Michel de Montaigne","emoji":"🗼","bonus":20,"description":"Les Essais, « Que sais-je ? », La Boétie et les cannibales.","lessons":montaigne,"group":"Par auteur"},
    {"id":"rousseau","title":"Jean-Jacques Rousseau","emoji":"🌿","bonus":20,"description":"Les Discours, Du contrat social, Émile et Les Confessions.","lessons":rousseau,"group":"Par auteur"},
    {"id":"stendhal","title":"Stendhal","emoji":"🟥","bonus":20,"description":"Le Rouge et le Noir, La Chartreuse de Parme et la cristallisation.","lessons":stendhal,"group":"Par auteur"},
    {"id":"rimbaud","title":"Arthur Rimbaud","emoji":"🚣","bonus":20,"description":"Du Dormeur du val aux Illuminations, puis le silence.","lessons":rimbaud,"group":"Par auteur"},
    {"id":"mythologie","title":"La mythologie grecque","emoji":"🏛️","bonus":20,"description":"Dieux, héros et épopées d'Homère : les histoires qui irriguent encore notre langue.","lessons":myth,"group":"Vues d\'ensemble"},
    {"id":"theatre-classique","title":"Molière et le théâtre classique","emoji":"🎭","bonus":20,"description":"Molière, Corneille, Racine et les règles du Grand Siècle.","lessons":tc,"group":"Vues d\'ensemble"},
    {"id":"ecrivains-xixe","title":"Les grands écrivains du XIXᵉ siècle","emoji":"🖋️","bonus":20,"description":"Hugo, Balzac, Flaubert, Baudelaire, Zola : le siècle d'or du roman français.","lessons":lit,"group":"Vues d\'ensemble"},
    {"id":"romans-etrangers","title":"Les grands romans étrangers","emoji":"📚","bonus":20,"description":"De Don Quichotte à Cent ans de solitude : les romans que le monde entier a lus.","lessons":rom,"group":"Vues d\'ensemble"},
    {"id":"poesie","title":"La poésie","emoji":"🪶","bonus":20,"description":"Des Fables de La Fontaine à Apollinaire, en passant par Verlaine et Rimbaud.","lessons":poe,"group":"Vues d\'ensemble"}]},
  {"id":"beaux-arts","title":"Beaux-arts","emoji":"🎨","description":"Les grands peintres et sculpteurs, de la Renaissance à l'art moderne.","themes":[
    {"id":"renaissance-italienne","title":"La Renaissance italienne","emoji":"🖌️","bonus":20,"description":"Botticelli, Léonard de Vinci, Michel-Ange, Raphaël et Titien.","lessons":ri},
    {"id":"impressionnisme","title":"L'impressionnisme","emoji":"🎨","bonus":20,"description":"Le mouvement qui a fait sortir la peinture de l'atelier pour capter la lumière.","lessons":imp},
    {"id":"picasso-art-moderne","title":"Picasso et l'art moderne","emoji":"🖼️","bonus":20,"description":"Du cubisme au pop art : la révolution des avant-gardes.","lessons":pic}]},
  {"id":"cinema","title":"Cinéma","emoji":"🎬","description":"Les débuts du septième art et les grands réalisateurs, film par film.","themes":[
    {"id":"debuts-cinema","title":"Les débuts du cinéma","emoji":"🎞️","bonus":20,"description":"Des frères Lumière à Citizen Kane : l'invention du septième art.","lessons":debuts},
    {"id":"nouvelle-vague","title":"La Nouvelle Vague","emoji":"🌊","bonus":20,"description":"Truffaut, Godard, Varda et les autres : la jeunesse qui a bousculé le cinéma français.","lessons":nv},
    {"id":"hitchcock","title":"Alfred Hitchcock","emoji":"🐦","bonus":20,"description":"Le maître du suspense, film par film.","lessons":hit},
    {"id":"kubrick","title":"Stanley Kubrick","emoji":"🛰️","bonus":20,"description":"Le perfectionniste qui a exploré tous les genres, film par film.","lessons":kub},
    {"id":"spielberg","title":"Steven Spielberg","emoji":"🦖","bonus":20,"description":"Du requin aux dinosaures, l'inventeur du blockbuster, film par film.","lessons":spi},
    {"id":"chaplin","title":"Charlie Chaplin","emoji":"🎩","bonus":20,"description":"Charlot, le vagabond qui a fait rire et pleurer le monde, film par film.","lessons":cha},
    {"id":"kurosawa","title":"Akira Kurosawa","emoji":"⚔️","bonus":20,"description":"Le maître japonais des samouraïs, qui a inspiré Hollywood, film par film.","lessons":kur},
    {"id":"coppola","title":"Francis Ford Coppola","emoji":"🍷","bonus":20,"description":"Le Parrain et Apocalypse Now : le géant du Nouvel Hollywood.","lessons":cop},
    {"id":"scorsese","title":"Martin Scorsese","emoji":"🚕","bonus":20,"description":"New York, la mafia et la culpabilité, de Taxi Driver au Loup de Wall Street.","lessons":sco},
    {"id":"tarantino","title":"Quentin Tarantino","emoji":"🗡️","bonus":20,"description":"Dialogues cultes, chapitres et vengeances, film par film.","lessons":tar},
    {"id":"nolan","title":"Christopher Nolan","emoji":"🌀","bonus":20,"description":"Le réalisateur qui joue avec le temps, de Memento à Oppenheimer.","lessons":nol},
    {"id":"miyazaki","title":"Hayao Miyazaki","emoji":"🌳","bonus":20,"description":"Totoro, Chihiro et le studio Ghibli, film par film.","lessons":miy}]},
  {"id":"musique","title":"Musique","emoji":"🎵","description":"Les grands compositeurs et musiciens, œuvre par œuvre.","themes":[
    {"id":"vivaldi","title":"Antonio Vivaldi","emoji":"🍂","bonus":20,"description":"Le Prêtre roux de Venise, des Quatre Saisons au Gloria.","lessons":viv,"group":"Musique classique"},
    {"id":"bach","title":"Jean-Sébastien Bach","emoji":"🎹","bonus":20,"description":"Le maître du baroque, de l'orgue aux Variations Goldberg.","lessons":bach,"group":"Musique classique"},
    {"id":"mozart","title":"Wolfgang Amadeus Mozart","emoji":"🎻","bonus":20,"description":"L'enfant prodige, ses opéras et son Requiem, œuvre par œuvre.","lessons":moz,"group":"Musique classique"},
    {"id":"beethoven","title":"Ludwig van Beethoven","emoji":"🎼","bonus":20,"description":"Le génie sourd, de la Lettre à Élise à l'Ode à la joie.","lessons":bee,"group":"Musique classique"},
    {"id":"chopin","title":"Frédéric Chopin","emoji":"🌙","bonus":20,"description":"Le poète du piano, entre Pologne et Paris.","lessons":cho,"group":"Musique classique"},
    {"id":"tchaikovski","title":"Piotr Ilitch Tchaïkovski","emoji":"🦢","bonus":20,"description":"Le Lac des cygnes, Casse-Noisette et l'âme russe.","lessons":tch,"group":"Musique classique"},
    {"id":"debussy","title":"Claude Debussy","emoji":"🌊","bonus":20,"description":"Le Faune, La Mer, Clair de lune : la révolution des sons.","lessons":deb,"group":"Musique classique"},
    {"id":"opera","title":"L'opéra : Verdi, Puccini, Bizet","emoji":"🎭","bonus":20,"description":"Les bases de l'opéra et ses trois compositeurs les plus joués.","lessons":ope,"group":"Musique classique"},
    {"id":"origines-rock","title":"Les origines du rock","emoji":"🎸","bonus":20,"description":"Du blues à Elvis, de Chuck Berry à Johnny Hallyday.","lessons":roc,"group":"Rock et pop"},
    {"id":"beatles","title":"Les Beatles","emoji":"🪲","bonus":20,"description":"Quatre garçons de Liverpool qui ont changé la musique.","lessons":btl,"group":"Rock et pop"},
    {"id":"rolling-stones","title":"Les Rolling Stones","emoji":"👅","bonus":20,"description":"Les mauvais garçons du rock, depuis 1962.","lessons":stn,"group":"Rock et pop"},
    {"id":"queen","title":"Queen","emoji":"👑","bonus":20,"description":"Freddie Mercury, Bohemian Rhapsody et les hymnes de stade.","lessons":que,"group":"Rock et pop"},
    {"id":"pink-floyd","title":"Pink Floyd","emoji":"🌈","bonus":20,"description":"Du psychédélisme à The Wall, album par album.","lessons":pfl,"group":"Rock et pop"},
    {"id":"michael-jackson","title":"Michael Jackson","emoji":"🕺","bonus":20,"description":"Des Jackson 5 à Thriller : le Roi de la pop.","lessons":mj,"group":"Rock et pop"},
    {"id":"piaf","title":"Édith Piaf","emoji":"🐦","bonus":20,"description":"La Môme, de la rue à l'Olympia.","lessons":piaf,"group":"Chanson française"},
    {"id":"brel","title":"Jacques Brel","emoji":"⛵","bonus":20,"description":"Le Grand Jacques, de Bruxelles aux Marquises.","lessons":brel,"group":"Chanson française"},
    {"id":"brassens","title":"Georges Brassens","emoji":"🎶","bonus":20,"description":"Le poète à la pipe et à la guitare.","lessons":brassens,"group":"Chanson française"},
    {"id":"gainsbourg","title":"Serge Gainsbourg","emoji":"🚬","bonus":20,"description":"Du Poinçonneur des Lilas à Gainsbarre.","lessons":gainsbourg,"group":"Chanson française"}]},
  {"id":"politique-francaise","title":"Politique française","emoji":"🇫🇷","description":"La Vᵉ République, ses institutions et ses présidents, de De Gaulle à Macron.","themes":[
    {"id":"institutions-ve","title":"Les institutions de la Vᵉ République","emoji":"🏛️","bonus":20,"description":"Constitution de 1958, pouvoirs du président, Parlement, gouvernement et cohabitations.","lessons":inst,"group":"Institutions"},
    {"id":"de-gaulle","title":"Charles de Gaulle (1959-1969)","emoji":"🎖️","bonus":20,"description":"Le fondateur de la Vᵉ République, de l'Algérie à Mai 68.","lessons":dg,"group":"Les présidents"},
    {"id":"pompidou","title":"Georges Pompidou (1969-1974)","emoji":"🏗️","bonus":20,"description":"La modernisation industrielle et les Trente Glorieuses finissantes.","lessons":pom,"group":"Les présidents"},
    {"id":"giscard","title":"Valéry Giscard d'Estaing (1974-1981)","emoji":"📺","bonus":20,"description":"Les réformes de société et le choc pétrolier.","lessons":vge,"group":"Les présidents"},
    {"id":"mitterrand","title":"François Mitterrand (1981-1995)","emoji":"🌹","bonus":20,"description":"L'alternance de 1981, le tournant de la rigueur et deux cohabitations.","lessons":mit,"group":"Les présidents"},
    {"id":"chirac","title":"Jacques Chirac (1995-2007)","emoji":"🍎","bonus":20,"description":"La dissolution de 1997, le quinquennat, 2002 et le non à l'Irak.","lessons":chi,"group":"Les présidents"},
    {"id":"sarkozy","title":"Nicolas Sarkozy (2007-2012)","emoji":"⚡","bonus":20,"description":"L'hyperprésident face à la crise de 2008.","lessons":sar,"group":"Les présidents"},
    {"id":"hollande","title":"François Hollande (2012-2017)","emoji":"🛵","bonus":20,"description":"Mariage pour tous, attentats et renoncement.","lessons":hol,"group":"Les présidents"},
    {"id":"macron","title":"Emmanuel Macron (depuis 2017)","emoji":"🚀","bonus":20,"description":"Gilets jaunes, Covid, retraites et dissolution de 2024.","lessons":mac,"group":"Les présidents"}]},
  {"id":"anecdotes","title":"Anecdotes historiques","emoji":"🗝️","description":"Histoires vraies et étonnantes, et légendes passées au crible des sources.","themes":[
    {"id":"destins-14-18","title":"Destins incroyables de 14-18","emoji":"🎖️","bonus":20,"description":"Alvin York, Eugene Bullard, le chien Stubby, la trêve de Noël et les taxis de la Marne.","lessons":d14,"group":"Destins incroyables"},
    {"id":"destins-39-45","title":"Destins incroyables de 39-45","emoji":"🕵️","bonus":20,"description":"L'agent double Garbo, Pilecki à Auschwitz, Onoda dans la jungle et l'ours Wojtek.","lessons":d39,"group":"Destins incroyables"},
    {"id":"legendes-demelees","title":"Légendes démêlées","emoji":"🔍","bonus":20,"description":"Napoléon petit, Néron et sa lyre, les casques à cornes : le vrai et le faux.","lessons":leg,"group":"Vrai ou faux ?"},
    {"id":"histoires-insolites","title":"Histoires insolites","emoji":"🦤","bonus":20,"description":"La guerre la plus courte, la guerre des émeus, le vol de La Joconde.","lessons":ins,"group":"Insolite"}]},
  {"id":"sciences-humaines","title":"Sciences humaines","emoji":"🧠","description":"Les grands sociologues et leurs idées, œuvre par œuvre.","themes":[
    {"id":"durkheim","title":"Émile Durkheim","emoji":"📊","bonus":20,"description":"Le fait social, la division du travail, Le Suicide et la religion.","lessons":durkheim,"group":"Sociologie"},
    {"id":"weber","title":"Max Weber","emoji":"⛪","bonus":20,"description":"L'éthique protestante, la domination légitime et la sociologie compréhensive.","lessons":weber,"group":"Sociologie"},
    {"id":"tocqueville","title":"Alexis de Tocqueville","emoji":"🗽","bonus":20,"description":"De la démocratie en Amérique et L'Ancien Régime et la Révolution.","lessons":tocqueville,"group":"Sociologie"},
    {"id":"bourdieu","title":"Pierre Bourdieu","emoji":"🎓","bonus":20,"description":"La reproduction scolaire, les capitaux, l'habitus et La Distinction.","lessons":bourdieu,"group":"Sociologie"},
    {"id":"goffman","title":"Erving Goffman","emoji":"🎭","bonus":20,"description":"La mise en scène de la vie quotidienne, les institutions totales et le stigmate.","lessons":goffman,"group":"Sociologie"},
    {"id":"becker","title":"Howard Becker","emoji":"🎹","bonus":20,"description":"Outsiders : la déviance comme étiquette.","lessons":becker,"group":"Sociologie"},
    {"id":"elias","title":"Norbert Elias","emoji":"🍴","bonus":20,"description":"La civilisation des mœurs et la société de cour.","lessons":elias,"group":"Sociologie"},
    {"id":"marx-sociologue","title":"Karl Marx sociologue","emoji":"⚒️","bonus":20,"description":"Classes sociales, lutte des classes et aliénation.","lessons":marx_socio,"group":"Sociologie"},
    {"id":"simmel","title":"Georg Simmel","emoji":"🏙️","bonus":20,"description":"L'argent, la grande ville, l'étranger et la mode.","lessons":simmel,"group":"Sociologie"},
    {"id":"aron","title":"Raymond Aron","emoji":"📰","bonus":20,"description":"L'Opium des intellectuels et le spectateur engagé.","lessons":aron,"group":"Sociologie"},
    {"id":"levi-strauss","title":"Claude Lévi-Strauss","emoji":"🪶","bonus":20,"description":"Tristes Tropiques, la parenté, la pensée sauvage et Race et histoire.","lessons":levistrauss,"group":"Anthropologie et philosophie"},
    {"id":"foucault","title":"Michel Foucault","emoji":"👁️","bonus":20,"description":"Surveiller et punir, la folie, les savoirs et le biopouvoir.","lessons":foucault,"group":"Anthropologie et philosophie"}]},
  {"id":"economie","title":"Économie","emoji":"📈","description":"Comprendre l'inflation, le chômage, la monnaie, les crises et la mondialisation.","themes":[
    {"id":"notions-economie","title":"Les notions de base","emoji":"⚖️","bonus":20,"description":"Offre et demande, PIB, inflation, chômage, impôts et dette.","lessons":ecn},
    {"id":"economistes","title":"Les grands économistes","emoji":"🧐","bonus":20,"description":"Smith, Marx, Keynes, Hayek et Friedman : les idées qui ont façonné le monde.","lessons":ecm},
    {"id":"crises-economiques","title":"Les grandes crises","emoji":"📉","bonus":20,"description":"1929, les chocs pétroliers, 2008 et les hyperinflations.","lessons":ecc},
    {"id":"monnaie-banques","title":"Monnaie et banques","emoji":"💶","bonus":20,"description":"De Crésus au bitcoin, en passant par l'euro et les banques centrales.","lessons":ecb},
    {"id":"mondialisation","title":"Commerce et mondialisation","emoji":"🚢","bonus":20,"description":"Ricardo, l'OMC, les conteneurs et les guerres commerciales.","lessons":ecw},
    {"id":"bourse","title":"Bourse et entreprises","emoji":"🏦","bonus":20,"description":"Actions, obligations, CAC 40 : comment fonctionne la Bourse.","lessons":ecf}]},
 ]
}
# contrôles
for ch in content["chapters"]:
  for th in ch["themes"]:
    for le in th["lessons"]:
      assert len(le["questions"]) >= le["pick"]+3, le["id"]
      for q in le["questions"]:
        assert q["source"]["url"].startswith("https://"), q
        if q["type"]=="qcm": assert len(q["choices"])==4 and q["answer"]==0
json.dump(content, open(sys.argv[1],"w"), ensure_ascii=False, indent=1)
n=sum(len(l["questions"]) for c in content["chapters"] for t in c["themes"] for l in t["lessons"])
print("ok", n, "questions")
