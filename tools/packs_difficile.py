# Lot 9 : durcir les sujets très connus (Révolution, 14-18, 39-45) et ajouter le 11 Septembre.
# HARD[id] = (paragraphe « Pour aller plus loin » ajouté à la leçon, {index de question remplacée: nouvelle question}).
# Les points déjà gagnés ne bougent pas : la progression est rangée par identifiant de leçon.
from gen_helpers import W, Q, N, T, O, P, K, L, IMG

R = "Raisonnement : "
def PLUS(t): return f'<p class="plus"><b>Pour aller plus loin.</b> {t}</p>'

HARD = {
 "rev-1": (PLUS("En 1787, le contrôleur général des finances <b>Calonne</b> propose un impôt payé par tous les propriétaires, privilégiés compris ; l'<b>assemblée des notables</b> le rejette. Le <b>13 juillet 1788</b>, un violent orage de grêle ravage les récoltes d'une partie du royaume : le prix du pain atteint un sommet à l'été 1789. Le tiers état représente alors environ <b>98 %</b> de la population."),
   {0: Q("Quel ministre propose en 1787 un impôt sur tous les propriétaires, rejeté par l'assemblée des notables ?",["Calonne","Necker","Turgot","Colbert"],0,"Turgot avait échoué dans ses réformes dès 1776.",W("Charles-Alexandre de Calonne")),
    1: Q("Quelle catastrophe du 13 juillet 1788 aggrave la crise ?",["Un orage de grêle qui ravage les récoltes","Un tremblement de terre à Paris","Une épidémie de peste","L'incendie de Versailles"],0,"La disette fait flamber le prix du pain.",W("Révolution française")),
    2: Q("Quelle part de la population le tiers état représente-t-il environ ?",["98 %","50 %","75 %","30 %"],0,"Clergé et noblesse réunis ne pèsent que 2 % environ.",W("Tiers état"))}),
 "rev-2": (PLUS("Le <b>11 juillet 1789</b>, le renvoi de <b>Necker</b>, ministre populaire, met Paris en émoi. Le matin du 14 juillet, la foule s'empare de fusils aux <b>Invalides</b>, puis marche sur la Bastille pour trouver de la poudre. Le serment du Jeu de paume avait été prêté sous la présidence de l'astronome <b>Jean Sylvain Bailly</b>, qui devient ensuite maire de Paris."),
   {1: Q("Quel renvoi, le 11 juillet 1789, met le feu aux poudres à Paris ?",["Celui de Necker","Celui de Calonne","Celui de La Fayette","Celui de Mirabeau"],0,"",W("Jacques Necker")),
    3: Q("Où la foule prend-elle des fusils le matin du 14 juillet 1789 ?",["Aux Invalides","À l'Arsenal de Vincennes","Au Louvre","À l'Hôtel de Ville de Versailles"],0,"Il lui manque la poudre, qu'elle va chercher à la Bastille.",W("Prise de la Bastille")),
    5: Q("Qui préside la séance du serment du Jeu de paume ?",["Jean Sylvain Bailly","Mirabeau","Sieyès","Robespierre"],0,"Il devient le premier maire de Paris.",W("Jean Sylvain Bailly"))}),
 "rev-3": (PLUS("Le <b>17 juillet 1791</b>, la Garde nationale tire sur des pétitionnaires qui réclament la déchéance du roi au Champ-de-Mars : c'est la <b>fusillade du Champ-de-Mars</b>. Le <b>manifeste de Brunswick</b> (juillet 1792) menace Paris d'une « subversion totale » s'il est fait du mal au roi : il précipite la chute de la monarchie. Début septembre 1792, plus d'un millier de prisonniers sont tués : ce sont les <b>massacres de Septembre</b>."),
   {1: Q("Quel événement du 17 juillet 1791 voit la Garde nationale tirer sur des pétitionnaires ?",["La fusillade du Champ-de-Mars","La journée des Tuiles","La prise des Tuileries","La Grande Peur"],0,"Ils réclamaient la déchéance du roi après Varennes.",W("Fusillade du Champ-de-Mars")),
    3: Q("Quel texte de juillet 1792 menace Paris de représailles s'il est fait du mal au roi ?",["Le manifeste de Brunswick","La déclaration de Pillnitz","Le serment civique","Le décret de Trianon"],0,"Signé par le duc de Brunswick, chef de l'armée prussienne.",W("Manifeste de Brunswick")),
    7: Q("Que désignent les « massacres de Septembre » 1792 ?",["Les tueries de prisonniers dans les prisons parisiennes","L'exécution du roi","Les combats de Valmy","La répression de la Vendée"],0,"Plus d'un millier de victimes.",W("Massacres de Septembre"))}),
 "rev-4": (PLUS("En mars 1793 éclate dans l'Ouest l'insurrection de la <b>Vendée</b>, royaliste et catholique, réprimée avec une extrême violence. La <b>loi du 22 prairial an II</b> (10 juin 1794) supprime l'essentiel des garanties des accusés : c'est la « <b>Grande Terreur</b> ». Deux jours plus tôt, Robespierre a présidé la fête de l'<b>Être suprême</b>, culte censé remplacer le catholicisme."),
   {0: Q("Quelle insurrection royaliste éclate dans l'Ouest en mars 1793 ?",["La guerre de Vendée","La Fronde","La révolte des Camisards","La chouannerie de 1832"],0,"",W("Guerre de Vendée")),
    2: Q("Quelle loi de juin 1794 ouvre la « Grande Terreur » ?",["La loi du 22 prairial","La loi des suspects","La loi Le Chapelier","Le décret du 4 août"],0,"Elle supprime avocats et témoins dans bien des cas.",W("Loi du 22 prairial an II")),
    4: Q("Quel culte Robespierre fait-il célébrer le 8 juin 1794 ?",["Celui de l'Être suprême","Celui de la Raison","Celui de Mithra","Celui de la Nation"],0,"Le culte de la Raison, plus antireligieux, l'avait précédé.",W("Culte de l'Être suprême"))}),
 "ww-1": (PLUS("Le <b>plan Schlieffen</b> prévoyait de battre la France en six semaines en passant par la Belgique, avant de se retourner contre la Russie. À l'Est, les Russes sont écrasés à <b>Tannenberg</b> fin août 1914. À l'Ouest, après la Marne, chaque armée tente de déborder l'autre par le nord : c'est la « <b>course à la mer</b> », qui fige le front jusqu'à la mer du Nord."),
   {0: Q("Comment s'appelle le plan allemand qui prévoit de battre la France en passant par la Belgique ?",["Le plan Schlieffen","Le plan XVII","Le plan Marshall","Le plan Barbarossa"],0,"Le plan XVII est le plan français.",W("Plan Schlieffen")),
    2: Q("Quelle bataille d'août 1914 voit l'écrasement des Russes en Prusse-Orientale ?",["Tannenberg","Gorlice","Lemberg","Caporetto"],0,"",W("Bataille de Tannenberg (1914)")),
    5: Q("Comment appelle-t-on les tentatives de débordement vers le nord à l'automne 1914 ?",["La course à la mer","La guerre de mouvement","La Grande Retraite","Le coup de faux"],0,"Elle fige le front jusqu'à la mer du Nord.",W("Course à la mer"))}),
 "ww-2": (PLUS("À Verdun, le <b>fort de Douaumont</b> tombe dès le <b>25 février 1916</b>. Le chef d'état-major allemand <b>Falkenhayn</b> voulait, selon ses mémoires, « saigner à blanc » l'armée française. Sur la Somme, le <b>1ᵉʳ juillet 1916</b> est le jour le plus meurtrier de l'histoire de l'armée britannique : près de <b>20 000 tués</b>."),
   {0: Q("Quel fort de Verdun tombe aux mains des Allemands dès le 25 février 1916 ?",["Douaumont","Vaux","Souville","Mort-Homme"],0,"Il est repris par les Français en octobre 1916.",W("Fort de Douaumont")),
    1: Q("Quel chef allemand lance l'offensive sur Verdun ?",["Falkenhayn","Ludendorff","Hindenburg","Moltke"],0,"",W("Erich von Falkenhayn")),
    4: Q("Combien de soldats britanniques sont tués le premier jour de la Somme ?",["Près de 20 000","Environ 2 000","Près de 100 000","Environ 500"],0,"Le 1ᵉʳ juillet 1916.",W("Bataille de la Somme"))}),
 "ww-3": (PLUS("En janvier 1917, les Britanniques interceptent le <b>télégramme Zimmermann</b>, par lequel l'Allemagne propose une alliance au Mexique contre les États-Unis : sa publication pousse Washington à la guerre. En 1915, les Alliés échouent à forcer le détroit des Dardanelles à <b>Gallipoli</b>. En 1916, les accords secrets <b>Sykes-Picot</b> prévoient le partage du Moyen-Orient ottoman entre la France et le Royaume-Uni."),
   {1: Q("Quel télégramme intercepté, proposant une alliance au Mexique, pousse les États-Unis à la guerre ?",["Le télégramme Zimmermann","La dépêche d'Ems","Le télégramme Kruger","Le message de Pearl"],0,"La dépêche d'Ems déclenche la guerre de 1870.",W("Télégramme Zimmermann")),
    5: Q("Quelle opération alliée de 1915 tente de forcer le détroit des Dardanelles ?",["La bataille de Gallipoli","La bataille du Jutland","La bataille de l'Isonzo","La bataille de Salonique"],0,"Un échec coûteux, notamment pour les Australiens et Néo-Zélandais.",W("Bataille des Dardanelles")),
    6: Q("Quels accords secrets de 1916 partagent le Moyen-Orient entre la France et le Royaume-Uni ?",["Les accords Sykes-Picot","Les accords de Locarno","Le traité de Sèvres","Les accords de Yalta"],0,"",W("Accords Sykes-Picot"))}),
 "ww-4": (PLUS("Au printemps 1918, libérée du front russe, l'Allemagne lance une dernière série d'offensives, l'<b>offensive du printemps</b>, qui échoue. Après la guerre, le <b>traité de Trianon</b> (1920) ampute la Hongrie d'environ deux tiers de son territoire. Dès 1919, l'économiste <b>Keynes</b> critique les réparations imposées à l'Allemagne dans <i>Les Conséquences économiques de la paix</i>."),
   {1: Q("Quel nom porte la dernière grande offensive allemande, en 1918 ?",["L'offensive du printemps","L'offensive Broussilov","L'offensive Nivelle","L'offensive des Ardennes"],0,"",W("Offensive du printemps")),
    2: Q("Quel traité de 1920 ampute la Hongrie d'environ deux tiers de son territoire ?",["Le traité de Trianon","Le traité de Saint-Germain","Le traité de Neuilly","Le traité de Sèvres"],0,"Saint-Germain concerne l'Autriche, Neuilly la Bulgarie, Sèvres l'Empire ottoman.",W("Traité de Trianon")),
    5: Q("Quel économiste dénonce dès 1919 les réparations imposées à l'Allemagne ?",["Keynes","Hayek","Schumpeter","Friedman"],0,"Dans Les Conséquences économiques de la paix.",W("Les Conséquences économiques de la paix"))}),
 "gm-1": (PLUS("Par les <b>accords de Munich</b> (septembre 1938), la France et le Royaume-Uni laissent Hitler annexer les Sudètes. En juin 1940, le président du Conseil <b>Paul Reynaud</b> démissionne et Pétain lui succède. Le <b>10 juillet 1940</b>, à Vichy, <b>569</b> parlementaires votent les pleins pouvoirs à Pétain ; 80 votent contre."),
   {0: Q("Quels accords de 1938 laissent Hitler annexer les Sudètes ?",["Les accords de Munich","Le pacte d'Acier","L'Anschluss","Les accords de Locarno"],0,"L'Anschluss est l'annexion de l'Autriche (mars 1938).",W("Accords de Munich")),
    1: Q("Quel président du Conseil démissionne le 16 juin 1940, laissant la place à Pétain ?",["Paul Reynaud","Édouard Daladier","Léon Blum","Pierre Laval"],0,"",W("Paul Reynaud")),
    7: N("Combien de parlementaires votent les pleins pouvoirs à Pétain le 10 juillet 1940 ?",569,"80 votent contre.",W("Loi constitutionnelle du 10 juillet 1940"),tol=10)}),
 "gm-2": (PLUS("Dès le <b>3 octobre 1940</b>, sans demande allemande, Vichy adopte un <b>statut des Juifs</b> qui les exclut de nombreuses professions. Le <b>22 juin 1942</b>, le chef du gouvernement <b>Pierre Laval</b> déclare publiquement souhaiter la victoire de l'Allemagne. <b>Jean Moulin</b> est arrêté le <b>21 juin 1943</b> à <b>Caluire</b>, près de Lyon, et meurt des suites des tortures infligées par la Gestapo de Klaus Barbie."),
   {0: Q("Quelle loi de Vichy d'octobre 1940 exclut les Juifs de nombreuses professions ?",["Le statut des Juifs","Le Service du travail obligatoire","La Charte du travail","La loi Pétain"],0,"Adoptée sans demande allemande.",W("Lois sur le statut des Juifs du régime de Vichy")),
    1: Q("Quel chef du gouvernement de Vichy déclare en 1942 souhaiter la victoire de l'Allemagne ?",["Pierre Laval","François Darlan","Philippe Pétain","Joseph Darnand"],0,"",W("Pierre Laval")),
    3: Q("Où Jean Moulin est-il arrêté en juin 1943 ?",["À Caluire, près de Lyon","À Paris","À Marseille","À Bordeaux"],0,"Par la Gestapo de Klaus Barbie.",W("Jean Moulin"))}),
 "gm-3": (PLUS("La loi américaine du <b>prêt-bail</b> (mars 1941) permet d'armer le Royaume-Uni puis l'URSS avant même l'entrée en guerre des États-Unis. Le <b>siège de Léningrad</b> dure près de <b>900 jours</b> (1941-1944) et cause la mort d'environ un million de civils. À l'été 1943, la bataille de <b>Koursk</b> est l'un des plus grands affrontements de chars de l'histoire."),
   {1: Q("Quelle loi américaine de 1941 permet d'armer le Royaume-Uni avant l'entrée en guerre ?",["Le prêt-bail","Le plan Marshall","Le New Deal","La loi de neutralité"],0,"",W("Prêt-bail")),
    2: Q("Combien de temps dure environ le siège de Léningrad ?",["Près de 900 jours","Trois mois","Un an","Cinq ans"],0,"De septembre 1941 à janvier 1944.",W("Siège de Léningrad")),
    4: Q("Quelle bataille de l'été 1943 est l'un des plus grands affrontements de chars de l'histoire ?",["Koursk","Stalingrad","El-Alamein","Kharkov"],0,"",W("Bataille de Koursk"))}),
 "gm-4": (PLUS("À <b>Treblinka</b>, en Pologne, entre 700 000 et 900 000 personnes, pour la plupart juives, sont assassinées en un peu plus d'un an, dans le cadre de l'<b>opération Reinhard</b> (Belzec, Sobibor, Treblinka). En <b>avril 1943</b>, les derniers Juifs du ghetto de Varsovie se soulèvent : c'est l'<b>insurrection du ghetto de Varsovie</b>."),
   {1: Q("Quel centre de mise à mort fait entre 700 000 et 900 000 victimes en un peu plus d'un an ?",["Treblinka","Dachau","Buchenwald","Ravensbrück"],0,"Dachau, Buchenwald et Ravensbrück sont des camps de concentration.",W("Treblinka")),
    3: N("En quelle année éclate l'insurrection du ghetto de Varsovie ?",1943,"En avril 1943.",W("Insurrection du ghetto de Varsovie")),
    7: Q("Quel nom porte l'extermination des Juifs de Pologne à Belzec, Sobibor et Treblinka ?",["L'opération Reinhard","La nuit de Cristal","L'opération Barbarossa","La conférence de Wannsee"],0,"",W("Opération Reinhard"))}),
 "gm-5": (PLUS("L'<b>opération Fortitude</b> fait croire aux Allemands que le vrai débarquement aura lieu dans le Pas-de-Calais. Le <b>15 août 1944</b>, un second débarquement a lieu en Provence : l'<b>opération Dragoon</b>, avec de nombreuses troupes françaises. En décembre 1944, la contre-offensive allemande des <b>Ardennes</b> surprend les Alliés, avant d'être repoussée."),
   {0: Q("Quelle opération fait croire aux Allemands à un débarquement dans le Pas-de-Calais ?",["Fortitude","Overlord","Neptune","Market Garden"],0,"Neptune est la phase navale d'Overlord.",W("Opération Fortitude")),
    5: Q("Quel nom porte le débarquement de Provence du 15 août 1944 ?",["L'opération Dragoon","L'opération Torch","L'opération Husky","L'opération Jubilee"],0,"Torch : Afrique du Nord (1942) ; Husky : Sicile (1943) ; Jubilee : Dieppe (1942).",W("Débarquement de Provence")),
    7: Q("Quelle contre-offensive allemande de décembre 1944 surprend les Alliés ?",["La bataille des Ardennes","La bataille de Normandie","La bataille d'Arnhem","La bataille de Berlin"],0,"",W("Bataille des Ardennes"))}),
}

def apply_hard(lessons):
    """Applique HARD aux leçons concernées (modifie la liste en place)."""
    for le in lessons:
        if le["id"] in HARD:
            extra, repl = HARD[le["id"]]
            le["html"] += extra
            for i, q in repl.items(): le["questions"][i] = q

# ===================== LE 11 SEPTEMBRE =====================
s911 = W("Attentats du 11 septembre 2001")
sept = [
L("sep-1","Le 11 septembre 2001", P(
 "Le <b>11 septembre 2001</b>, <b>19 terroristes</b> du réseau <b>Al-Qaïda</b>, dirigé par <b>Oussama ben Laden</b>, détournent <b>quatre avions de ligne</b> américains. Deux s'écrasent sur les tours jumelles du <b>World Trade Center</b>, à New York, à 8 h 46 et 9 h 03 ; les deux tours s'effondrent en moins de deux heures. Un troisième frappe le <b>Pentagone</b>, près de Washington.",
 "Dans le quatrième avion, le <b>vol United 93</b>, les passagers, informés par téléphone des autres attaques, se révoltent contre les pirates : l'appareil s'écrase dans un champ de <b>Pennsylvanie</b>, près de Shanksville, sans atteindre sa cible à Washington. Les attentats font <b>2 977 morts</b>. Le chef opérationnel des pirates est <b>Mohammed Atta</b> ; quinze des dix-neuf sont saoudiens.",
 "Le lendemain, le journal <i>Le Monde</i> titre son éditorial « <b>Nous sommes tous Américains</b> ». Pour la première fois de son histoire, l'<b>OTAN</b> invoque l'<b>article 5</b> de son traité : une attaque contre un membre est une attaque contre tous.",
 K("11 septembre 2001 : 19 terroristes d'Al-Qaïda (Ben Laden), 4 avions détournés. World Trade Center (deux tours effondrées), Pentagone, vol United 93 écrasé en Pennsylvanie après la révolte des passagers. Près de 3 000 morts. Mohammed Atta ; quinze pirates saoudiens. « Nous sommes tous Américains » (Le Monde). Première invocation de l'article 5 de l'OTAN.")),
 [s911],
 [N("Combien de terroristes participent aux attentats du 11 septembre ?",19,"",s911),
  N("Combien d'avions sont détournés le 11 septembre 2001 ?",4,"",s911),
  Q("Quel bâtiment est frappé par le troisième avion ?",["Le Pentagone","La Maison-Blanche","Le Capitole","L'Empire State Building"],0,"",s911),
  Q("Où s'écrase le vol United 93 ?",["Dans un champ de Pennsylvanie","Sur le Capitole","Dans l'Hudson","Sur la Maison-Blanche"],0,"Près de Shanksville.",W("Vol 93 United Airlines")),
  Q(R+"pourquoi le vol United 93 n'atteint-il pas sa cible ?",["Les passagers, informés des autres attaques, se révoltent","L'aviation l'abat au-dessus de New York","Les pirates se trompent de ville","Il tombe en panne de carburant"],0,"Ils avaient appris par téléphone le sort des autres avions.",W("Vol 93 United Airlines")),
  Q("Quelle nationalité ont quinze des dix-neuf pirates ?",["Saoudienne","Afghane","Irakienne","Pakistanaise"],0,"Aucun n'est afghan ni irakien.",s911),
  Q("Qui est le chef opérationnel des pirates de l'air ?",["Mohammed Atta","Oussama ben Laden","Ayman al-Zawahiri","Khalid Cheikh Mohammed"],0,"Ben Laden commande, Khalid Cheikh Mohammed a conçu le plan.",W("Mohammed Atta")),
  Q("Quel journal français titre son éditorial « Nous sommes tous Américains » ?",["Le Monde","Le Figaro","Libération","L'Humanité"],0,"Le 12 septembre 2001.",s911),
  Q("Quelle première l'OTAN connaît-elle après le 11 septembre ?",["L'invocation de l'article 5 (défense collective)","Sa dissolution","L'entrée de la Russie","Le bombardement de New York"],0,"",W("Organisation du traité de l'Atlantique nord")),
  N("Combien de morts font environ les attentats du 11 septembre ?",3000,"Environ 2 977 victimes, sans compter les terroristes.",s911,tol=200),
 ]),
L("sep-2","La « guerre contre le terrorisme »", P(
 "Le président <b>George W. Bush</b> déclare la « <b>guerre contre le terrorisme</b> ». Le <b>7 octobre 2001</b>, les États-Unis attaquent l'<b>Afghanistan</b>, où le régime des <b>talibans</b> abrite Ben Laden ; les talibans sont chassés du pouvoir en quelques semaines. Aux États-Unis, le <b>Patriot Act</b> (octobre 2001) élargit les pouvoirs de surveillance, et la prison de <b>Guantánamo</b>, sur une base américaine à Cuba, reçoit ses premiers détenus en janvier 2002.",
 "En <b>2003</b>, les États-Unis envahissent l'<b>Irak</b> de Saddam Hussein, accusé de détenir des <b>armes de destruction massive</b> : aucune ne sera trouvée. La France, par la voix de Dominique de Villepin à l'ONU, s'y oppose. L'Irak n'avait par ailleurs aucun lien démontré avec les attentats.",
 "Ben Laden est tué le <b>2 mai 2011</b> par un commando américain à <b>Abbottabad</b>, au <b>Pakistan</b>. Après vingt ans de guerre, les dernières troupes américaines quittent l'Afghanistan en <b>août 2021</b>, et les <b>talibans</b> reprennent aussitôt le pouvoir. À New York, le <b>One World Trade Center</b>, haut de 541 m, ouvre en 2014.",
 K("Bush : « guerre contre le terrorisme ». Afghanistan (7 octobre 2001), chute des talibans. Patriot Act (2001), Guantánamo (janvier 2002). Irak (2003) : armes de destruction massive jamais trouvées, opposition de la France. Ben Laden tué à Abbottabad, Pakistan (2 mai 2011). Retrait d'Afghanistan (août 2021), retour des talibans. One World Trade Center (2014).")),
 [W("Guerre contre le terrorisme"), W("Guerre d'Afghanistan (2001-2021)")],
 [Q("Quel pays les États-Unis attaquent-ils dès octobre 2001 ?",["L'Afghanistan","L'Irak","L'Iran","La Syrie"],0,"Le 7 octobre 2001.",W("Guerre d'Afghanistan (2001-2021)")),
  Q("Quel régime abritait Ben Laden en Afghanistan ?",["Les talibans","Les moudjahidines de Massoud","Le régime communiste","Une monarchie"],0,"",W("Talibans")),
  Q("Quelle loi américaine d'octobre 2001 élargit les pouvoirs de surveillance ?",["Le Patriot Act","Le Freedom Act","Le Homeland Act","Le Clean Act"],0,"",W("USA PATRIOT Act")),
  Q("Où se trouve la prison de Guantánamo ?",["Sur une base américaine à Cuba","En Floride","En Afghanistan","À Porto Rico"],0,"",W("Camp de Guantánamo")),
  Q("Quel argument est avancé pour envahir l'Irak en 2003 ?",["La présence d'armes de destruction massive","L'implication de l'Irak dans le 11 Septembre, prouvée","L'invasion du Koweït","Un attentat irakien à Washington"],0,"Aucune arme de ce type ne sera trouvée.",W("Guerre d'Irak")),
  Q(R+"pourquoi l'invasion de l'Irak est-elle souvent jugée sans lien avec le 11 Septembre ?",["Aucun lien entre le régime de Saddam Hussein et les attentats n'a été démontré","Saddam Hussein était mort","L'Irak avait aidé les États-Unis","Les pirates étaient tous irakiens"],0,"Quinze des pirates étaient saoudiens.",W("Guerre d'Irak")),
  Q("Dans quel pays Ben Laden est-il tué en 2011 ?",["Au Pakistan","En Afghanistan","En Arabie saoudite","Au Yémen"],0,"À Abbottabad, le 2 mai 2011.",W("Mort d'Oussama ben Laden")),
  N("En quelle année les dernières troupes américaines quittent-elles l'Afghanistan ?",2021,"Les talibans reprennent aussitôt le pouvoir.",W("Guerre d'Afghanistan (2001-2021)")),
  Q("Quelle haute tour remplace le World Trade Center à New York ?",["Le One World Trade Center","Le Freedom Plaza","La Liberty Tower","Le Hudson Yards"],0,"Haut de 541 m, ouvert en 2014.",W("One World Trade Center")),
 ]),
]

SEPT_IMG = {}
