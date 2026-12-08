# Politique française (lot 8a) : institutions de la Vᵉ République et un thème par président.
from gen_helpers import W, Q, N, T, O, P, K, L, IMG

R = "Raisonnement : "
sVe = W("Constitution française du 4 octobre 1958")

# ===================== INSTITUTIONS =====================
inst = [
L("ve-1","La Constitution de 1958 et le président", P(
 "La <b>Vᵉ République</b> naît de la crise algérienne. Rappelé au pouvoir en 1958, le général <b>de Gaulle</b> fait rédiger une nouvelle Constitution, notamment par <b>Michel Debré</b>. Elle est approuvée par <b>référendum</b> le 28 septembre 1958 et promulguée le <b>4 octobre 1958</b>. Elle veut en finir avec l'instabilité de la IVᵉ République, où les gouvernements tombaient sans cesse.",
 "Le <b>président de la République</b> en est la clé de voûte. Il nomme le Premier ministre, peut <b>dissoudre</b> l'Assemblée nationale (article 12), soumettre un texte au <b>référendum</b>, et dispose en cas de crise grave de pouvoirs exceptionnels (<b>article 16</b>). Il est chef des armées.",
 "D'abord élu par un collège d'environ 80 000 grands électeurs, il est élu au <b>suffrage universel direct</b> depuis le référendum de <b>1962</b> ; la première élection de ce type a lieu en <b>1965</b>. Son mandat passe de <b>sept ans</b> (septennat) à <b>cinq ans</b> (quinquennat) après le référendum de <b>2000</b>, appliqué pour la première fois en 2002. Depuis 2008, il ne peut faire plus de <b>deux mandats consécutifs</b>.",
 K("Constitution du 4 octobre 1958 (de Gaulle, Michel Debré), approuvée par référendum. Président : nomme le Premier ministre, dissolution (art. 12), référendum, pouvoirs exceptionnels (art. 16), chef des armées. Suffrage universel direct depuis 1962 (première élection en 1965). Quinquennat depuis le référendum de 2000. Deux mandats consécutifs au plus depuis 2008.")),
 [sVe, W("Président de la République française")],
 [N("En quelle année est adoptée la Constitution de la Vᵉ République ?",1958,"Promulguée le 4 octobre.",sVe),
  Q("Quel juriste et proche de De Gaulle est le principal rédacteur de la Constitution ?",["Michel Debré","Georges Pompidou","René Cassin","Jean Moulin"],0,"Il devient le premier Premier ministre de la Vᵉ.",W("Michel Debré")),
  Q("Quel défaut de la IVᵉ République la Constitution de 1958 veut-elle corriger ?",["L'instabilité des gouvernements","La trop grande puissance du président","L'absence de Parlement","Le vote des femmes"],0,"Une vingtaine de gouvernements en douze ans.",W("Quatrième République (France)")),
  Q("Quel article donne au président des pouvoirs exceptionnels en cas de crise grave ?",["L'article 16","L'article 49","L'article 1","L'article 89"],0,"De Gaulle l'utilise en 1961, après le putsch d'Alger.",W("Article 16 de la Constitution de la Cinquième République française")),
  Q("Quel pouvoir l'article 12 donne-t-il au président ?",["Dissoudre l'Assemblée nationale","Nommer les juges","Voter les lois","Fixer les impôts"],0,"",W("Dissolution de l'Assemblée nationale (France)")),
  N("Depuis quel référendum le président est-il élu au suffrage universel direct ?",1962,"Première élection de ce type en 1965.",W("Référendum français sur l'élection au suffrage universel du président de la République")),
  Q("Quel référendum réduit le mandat présidentiel à cinq ans ?",["Celui de 2000","Celui de 1962","Celui de 1969","Celui de 2005"],0,"Le quinquennat s'applique dès 2002.",W("Référendum constitutionnel français de 2000")),
  Q("Combien de mandats consécutifs un président peut-il faire depuis 2008 ?",["Deux","Un","Trois","Sans limite"],0,"Réforme constitutionnelle de 2008.",W("Président de la République française")),
  Q(R+"Emmanuel Macron, élu en 2017 et réélu en 2022, peut-il se présenter en 2027 ?",["Non, il aura fait deux mandats consécutifs","Oui, sans condition","Oui, s'il obtient l'accord du Sénat","Oui, mais seulement pour deux ans"],0,"La règle de 2008 l'en empêche.",W("Élection présidentielle française de 2027")),
 ]),
L("ve-2","Gouvernement, Parlement et cohabitation", P(
 "Le <b>Premier ministre</b> dirige le gouvernement, qui « détermine et conduit la politique de la Nation ». Il siège à l'hôtel de <b>Matignon</b>, tandis que le président réside à l'<b>Élysée</b>. Le gouvernement est responsable devant l'<b>Assemblée nationale</b>, qui peut le renverser par une <b>motion de censure</b>.",
 "Le <b>Parlement</b> comprend deux chambres : l'<b>Assemblée nationale</b>, <b>577 députés</b> élus au suffrage universel direct pour cinq ans, qui siège au palais Bourbon, et le <b>Sénat</b>, <b>348 sénateurs</b> élus au suffrage indirect, qui siège au palais du Luxembourg. L'<b>article 49.3</b> permet au gouvernement de faire adopter un texte sans vote, sauf si une motion de censure est votée.",
 "Quand le président et la majorité de l'Assemblée sont de camps opposés, le président doit nommer un Premier ministre de l'autre bord : c'est la <b>cohabitation</b>. Il y en a eu trois : <b>Mitterrand-Chirac</b> (1986-1988), <b>Mitterrand-Balladur</b> (1993-1995) et <b>Chirac-Jospin</b> (1997-2002). Le <b>Conseil constitutionnel</b>, neuf membres nommés pour neuf ans, vérifie que les lois respectent la Constitution.",
 K("Premier ministre à Matignon, président à l'Élysée. Gouvernement responsable devant l'Assemblée (motion de censure). Assemblée : 577 députés, palais Bourbon. Sénat : 348 sénateurs, palais du Luxembourg. Article 49.3. Trois cohabitations : Mitterrand-Chirac (1986), Mitterrand-Balladur (1993), Chirac-Jospin (1997-2002). Conseil constitutionnel : 9 membres, 9 ans.")),
 [W("Cinquième République (France)"), W("Cohabitation (politique)")],
 [Q("Où siège le Premier ministre ?",["À l'hôtel de Matignon","À l'Élysée","Au palais Bourbon","Au palais du Luxembourg"],0,"",W("Hôtel de Matignon")),
  N("Combien de députés compte l'Assemblée nationale ?",577,"",W("Assemblée nationale (France)")),
  N("Combien de sénateurs compte le Sénat ?",348,"",W("Sénat (France)")),
  Q("Où siège l'Assemblée nationale ?",["Au palais Bourbon","Au palais du Luxembourg","À Versailles","À Matignon"],0,"Le Sénat siège au palais du Luxembourg.",W("Palais Bourbon")),
  Q("Que permet l'article 49.3 ?",["Faire adopter un texte sans vote, sauf motion de censure","Dissoudre le Sénat","Organiser un référendum","Destituer le président"],0,"",W("Article 49 de la Constitution de la Cinquième République française")),
  Q("Qu'est-ce qu'une cohabitation ?",["Un président et un Premier ministre de camps opposés","Deux présidents en même temps","Un gouvernement sans ministres","Une alliance avec un pays voisin"],0,"",W("Cohabitation (politique)")),
  Q("Laquelle de ces paires n'a jamais été une cohabitation ?",["Chirac-Juppé","Mitterrand-Chirac","Mitterrand-Balladur","Chirac-Jospin"],0,"Alain Juppé est un Premier ministre de la même famille que Chirac (1995-1997).",W("Cohabitation (politique)")),
  Q(R+"en 1997, Chirac dissout l'Assemblée et la gauche gagne les législatives. Qui doit-il nommer à Matignon ?",["Un Premier ministre issu de la nouvelle majorité de gauche","Qui il veut, sans tenir compte des élections","Un membre de son propre parti obligatoirement","Personne : il gouverne seul"],0,"Ce sera Lionel Jospin, pour cinq ans.",W("Cohabitation (politique)")),
  N("Combien de membres nommés compte le Conseil constitutionnel ?",9,"Nommés pour neuf ans ; les anciens présidents en sont membres de droit s'ils le souhaitent.",W("Conseil constitutionnel (France)")),
 ]),
]

# ===================== DE GAULLE =====================
sDG=W("Charles de Gaulle")
dg = [
L("dg-1","1958-1962 : le retour et l'Algérie", P(
 "Le <b>13 mai 1958</b>, à <b>Alger</b>, des partisans de l'Algérie française et des militaires se soulèvent. La IVᵉ République, paralysée, fait appel au général <b>de Gaulle</b>, retiré à <b>Colombey-les-Deux-Églises</b> depuis 1946. Investi président du Conseil le 1ᵉʳ juin, il lance à Alger, le 4 juin, une formule volontairement ambiguë : « <b>Je vous ai compris !</b> ». En décembre 1958, il est élu président de la Vᵉ République.",
 "Constatant l'impasse de la guerre, il évolue vers l'<b>autodétermination</b> de l'Algérie. En avril <b>1961</b>, quatre généraux tentent un coup d'État à Alger, le « <b>putsch des généraux</b> », qui échoue. L'<b>OAS</b>, organisation armée clandestine, multiplie les attentats. Les <b>accords d'Évian</b> sont signés le <b>18 mars 1962</b>, et l'Algérie devient indépendante le <b>5 juillet 1962</b>.",
 "Le <b>22 août 1962</b>, au <b>Petit-Clamart</b>, De Gaulle échappe de peu à un attentat de l'OAS contre sa voiture. Il en tire argument pour faire élire le président au suffrage universel direct, approuvé par référendum en octobre 1962.",
 K("13 mai 1958 à Alger. De Gaulle rappelé de Colombey ; « Je vous ai compris ! » (4 juin 1958). Élu président en décembre 1958. Putsch des généraux (avril 1961), OAS. Accords d'Évian (18 mars 1962), indépendance (5 juillet 1962). Attentat du Petit-Clamart (22 août 1962), puis référendum sur l'élection du président au suffrage universel.")),
 [sDG, W("Crise de mai 1958")],
 [Q("Dans quelle ville éclate la crise du 13 mai 1958 ?",["Alger","Paris","Oran","Marseille"],0,"",W("Crise de mai 1958")),
  Q("Dans quel village De Gaulle s'était-il retiré ?",["Colombey-les-Deux-Églises","Domrémy","Chamonix","Saint-Tropez"],0,"En Haute-Marne.",W("Colombey-les-Deux-Églises")),
  Q("Quelle formule ambiguë De Gaulle lance-t-il à Alger le 4 juin 1958 ?",["« Je vous ai compris ! »","« Vive l'Algérie française ! »","« La France a perdu une bataille »","« Vive le Québec libre ! »"],0,"Chacun pouvait y entendre ce qu'il voulait.",W("Je vous ai compris")),
  Q("Qu'est-ce que le putsch des généraux d'avril 1961 ?",["Une tentative de coup d'État militaire à Alger","Une victoire militaire en Algérie","Une grève des officiers","Une élection truquée"],0,"Il échoue en quelques jours.",W("Putsch des généraux")),
  Q("Quelle organisation clandestine multiplie les attentats pour garder l'Algérie française ?",["L'OAS","Le FLN","Le CNR","Le SDECE"],0,"Le FLN est le mouvement indépendantiste algérien.",W("Organisation armée secrète")),
  Q("Quand sont signés les accords d'Évian ?",["Le 18 mars 1962","Le 13 mai 1958","Le 5 juillet 1962","Le 1ᵉʳ novembre 1954"],0,"Le 1ᵉʳ novembre 1954 marque le début de la guerre.",W("Accords d'Évian")),
  Q("Quelle est la date de l'indépendance de l'Algérie ?",["Le 5 juillet 1962","Le 18 mars 1962","Le 14 juillet 1962","Le 1ᵉʳ janvier 1960"],0,"",W("Guerre d'Algérie")),
  Q("Où De Gaulle échappe-t-il à un attentat le 22 août 1962 ?",["Au Petit-Clamart","À Colombey","À Alger","À l'Élysée"],0,"Sa voiture est criblée de balles.",W("Attentat du Petit-Clamart")),
  Q(R+"quelle réforme De Gaulle tire-t-il de l'attentat du Petit-Clamart ?",["L'élection du président au suffrage universel direct, pour que son successeur ait sa propre légitimité","Le rétablissement de la monarchie","La suppression du Sénat","Le vote à 18 ans"],0,"Adoptée par référendum en octobre 1962.",W("Attentat du Petit-Clamart")),
 ]),
L("dg-2","Une politique de grandeur", P(
 "De Gaulle veut une France <b>indépendante</b> des deux blocs. Le <b>13 février 1960</b>, la France fait exploser sa première <b>bombe atomique</b> dans le Sahara algérien (essai <b>Gerboise bleue</b>). La force de dissuasion nucléaire est créée. En <b>1966</b>, il retire la France du <b>commandement intégré de l'OTAN</b>, tout en restant dans l'Alliance.",
 "Il signe avec le chancelier <b>Adenauer</b> le <b>traité de l'Élysée</b> (<b>1963</b>), acte de réconciliation franco-allemande. En 1964, la France reconnaît la <b>Chine populaire</b>. Il refuse à deux reprises l'entrée du <b>Royaume-Uni</b> dans la CEE (1963 et 1967), le jugeant trop proche des États-Unis. En <b>1967</b>, à Montréal, il lance : « <b>Vive le Québec libre !</b> », provoquant une crise avec le Canada.",
 "À l'intérieur, le <b>nouveau franc</b> (1960) vaut cent anciens francs. En <b>1965</b>, lors de la première élection présidentielle au suffrage universel, il est mis en <b>ballottage</b> par <b>François Mitterrand</b> avant d'être réélu au second tour.",
 K("Bombe A (Gerboise bleue, 13 février 1960). Sortie du commandement intégré de l'OTAN (1966). Traité de l'Élysée avec Adenauer (1963). Reconnaissance de la Chine populaire (1964). Double veto à l'entrée du Royaume-Uni dans la CEE. « Vive le Québec libre ! » (1967). Nouveau franc (1960). Ballottage face à Mitterrand en 1965, puis réélu.")),
 [sDG],
 [Q("Comment s'appelle le premier essai nucléaire français, en 1960 ?",["Gerboise bleue","Trinity","Canopus","Mururoa I"],0,"Dans le Sahara algérien.",W("Gerboise bleue")),
  N("En quelle année la France quitte-t-elle le commandement intégré de l'OTAN ?",1966,"Elle y reviendra en 2009, sous Sarkozy.",W("Relations entre la France et l'OTAN")),
  Q("Avec quel chancelier allemand De Gaulle signe-t-il le traité de l'Élysée ?",["Konrad Adenauer","Willy Brandt","Helmut Kohl","Helmut Schmidt"],0,"En 1963.",W("Traité de l'Élysée")),
  Q("Quel pays communiste la France reconnaît-elle en 1964 ?",["La Chine populaire","L'URSS","Cuba","La Corée du Nord"],0,"",sDG),
  Q("À quel pays De Gaulle refuse-t-il deux fois l'entrée dans la CEE ?",["Le Royaume-Uni","L'Espagne","Le Danemark","L'Irlande"],0,"Il le juge trop lié aux États-Unis.",W("Procédure d'adhésion du Royaume-Uni aux Communautés européennes")),
  Q("Quelle phrase de De Gaulle crée une crise avec le Canada en 1967 ?",["« Vive le Québec libre ! »","« Je vous ai compris ! »","« L'Europe de l'Atlantique à l'Oural »","« Paris libéré ! »"],0,"À Montréal.",W("Vive le Québec libre")),
  Q("Combien d'anciens francs vaut un nouveau franc en 1960 ?",["Cent","Dix","Mille","Deux"],0,"",W("Nouveau franc")),
  Q("Qui met De Gaulle en ballottage à l'élection de 1965 ?",["François Mitterrand","Georges Pompidou","Valéry Giscard d'Estaing","Alain Poher"],0,"",W("Élection présidentielle française de 1965")),
  Q(R+"pourquoi De Gaulle quitte-t-il le commandement intégré de l'OTAN sans quitter l'Alliance ?",["Pour garder des alliés tout en décidant seul de l'emploi de ses forces","Pour rejoindre le pacte de Varsovie","Parce que l'OTAN est dissoute","Pour faire des économies uniquement"],0,"L'indépendance nationale, sans neutralité.",W("Relations entre la France et l'OTAN")),
 ]),
L("dg-3","Mai 68 et le départ", P(
 "En <b>mai 1968</b>, une révolte étudiante partie de l'université de <b>Nanterre</b> gagne la <b>Sorbonne</b> et le Quartier latin : barricades, slogans (« Il est interdit d'interdire »). Elle se double de la plus grande <b>grève générale</b> de l'histoire de France, avec des millions de grévistes.",
 "Le Premier ministre <b>Georges Pompidou</b> négocie les <b>accords de Grenelle</b> : le salaire minimum (SMIG) augmente d'environ <b>35 %</b>. Le 29 mai, De Gaulle disparaît quelques heures : il s'est rendu à <b>Baden-Baden</b>, auprès du général Massu. De retour, il <b>dissout</b> l'Assemblée. Aux élections de juin 1968, les gaullistes remportent une victoire écrasante.",
 "Mais De Gaulle veut un nouveau soutien populaire. Il met son mandat en jeu sur un <b>référendum</b> sur la régionalisation et la réforme du Sénat. Le « non » l'emporte le <b>27 avril 1969</b> ; il <b>démissionne</b> le lendemain. Il meurt à Colombey le <b>9 novembre 1970</b>. Pompidou annonce : « La France est veuve. »",
 K("Mai 68 : Nanterre, Sorbonne, barricades ; plus grande grève générale de l'histoire de France. Accords de Grenelle (Pompidou) : SMIG + 35 %. Voyage secret à Baden-Baden (29 mai). Dissolution, triomphe gaulliste en juin. Référendum perdu le 27 avril 1969, démission. Mort le 9 novembre 1970 à Colombey.")),
 [W("Mai 68"), sDG],
 [Q("De quelle université part la révolte étudiante de 1968 ?",["Nanterre","La Sorbonne","Lyon","Strasbourg"],0,"Elle gagne ensuite la Sorbonne.",W("Mai 68")),
  Q("Quel slogan est associé à Mai 68 ?",["« Il est interdit d'interdire »","« Travail, Famille, Patrie »","« Liberté, égalité, fraternité »","« Yes we can »"],0,"",W("Slogans de Mai 68")),
  Q("Qui négocie les accords de Grenelle ?",["Georges Pompidou","Charles de Gaulle","Michel Debré","Jacques Chirac seul"],0,"Le jeune Chirac y participe comme secrétaire d'État.",W("Accords de Grenelle")),
  Q("De combien le salaire minimum augmente-t-il avec les accords de Grenelle ?",["Environ 35 %","Environ 3 %","Environ 100 %","Il baisse"],0,"",W("Accords de Grenelle")),
  Q("Où De Gaulle se rend-il secrètement le 29 mai 1968 ?",["À Baden-Baden","À Colombey","À Londres","À Alger"],0,"Auprès du général Massu.",W("Mai 68")),
  Q("Quel est le résultat des législatives de juin 1968 ?",["Une victoire écrasante des gaullistes","Une victoire de la gauche","Une égalité parfaite","Elles sont annulées"],0,"",W("Élections législatives françaises de 1968")),
  Q("Sur quoi porte le référendum de 1969 perdu par De Gaulle ?",["La régionalisation et la réforme du Sénat","L'Algérie","L'Europe","Le quinquennat"],0,"",W("Référendum constitutionnel français de 1969")),
  N("En quelle année meurt Charles de Gaulle ?",1970,"Le 9 novembre, à Colombey.",sDG),
  Q(R+"De Gaulle aurait pu rester au pouvoir après le « non » de 1969. Pourquoi démissionne-t-il ?",["Il avait lié son maintien à la confiance du peuple exprimée par référendum","La Constitution l'y obligeait","Il était malade","Le Sénat l'a destitué"],0,"Une conception très personnelle du lien entre le chef et le peuple.",W("Référendum constitutionnel français de 1969")),
 ]),
]

# ===================== POMPIDOU =====================
sPom=W("Georges Pompidou")
pom = [
L("pom-1","Georges Pompidou, de Matignon à l'Élysée", P(
 "<b>Georges Pompidou</b>, né en 1911 dans le Cantal, est un ancien élève de l'<b>École normale supérieure</b> et un agrégé de lettres. Il a été banquier chez <b>Rothschild</b>. Collaborateur fidèle de De Gaulle, il devient <b>Premier ministre</b> de 1962 à 1968, plus de six ans : un record sous la Vᵉ République.",
 "Après le départ de De Gaulle, il est élu président en <b>juin 1969</b>, face au président du Sénat <b>Alain Poher</b>, qui assurait l'intérim. Son Premier ministre, <b>Jacques Chaban-Delmas</b>, propose une « <b>nouvelle société</b> » plus ouverte. Pompidou accepte l'entrée du <b>Royaume-Uni</b> dans la CEE, approuvée par référendum en 1972 et effective en <b>1973</b>.",
 "Pompidou veut moderniser le pays : <b>autoroutes</b>, programme nucléaire, lancement du <b>TGV</b>, coopération européenne pour l'avion <b>Airbus</b> (1970), soutien au <b>Concorde</b>. Amateur d'art contemporain, il lance un grand centre culturel sur le plateau Beaubourg, le futur <b>Centre Pompidou</b>, inauguré en 1977. Atteint d'une maladie rare qu'il cache, il <b>meurt en fonction</b> le <b>2 avril 1974</b>, le seul président de la Vᵉ dans ce cas.",
 K("Normalien, banquier chez Rothschild. Premier ministre de 1962 à 1968 (record). Élu en 1969 face à Alain Poher. « Nouvelle société » de Chaban-Delmas. Entrée du Royaume-Uni dans la CEE (1973). Modernisation : autoroutes, TGV, Airbus, Concorde. Centre Pompidou (1977). Meurt en fonction le 2 avril 1974.")),
 [sPom],
 [Q("Quelle grande école Pompidou a-t-il fréquentée ?",["L'École normale supérieure","L'ENA","Polytechnique","Saint-Cyr"],0,"L'ENA n'est créée qu'en 1945.",sPom),
  Q("Dans quelle banque Pompidou a-t-il travaillé, comme plus tard Macron ?",["Rothschild","Lazard","BNP","Crédit lyonnais"],0,"",sPom),
  Q("Combien de temps Pompidou est-il Premier ministre ?",["Plus de six ans, un record","Six mois","Un an","Dix ans"],0,"De 1962 à 1968.",sPom),
  Q("Qui Pompidou bat-il à l'élection de 1969 ?",["Alain Poher","François Mitterrand","Valéry Giscard d'Estaing","Jacques Duclos"],0,"Le président du Sénat, qui assurait l'intérim.",W("Élection présidentielle française de 1969")),
  Q("Quel programme porte son Premier ministre Chaban-Delmas ?",["La « nouvelle société »","Le « changer la vie »","La « fracture sociale »","La « rupture »"],0,"« Changer la vie » est un slogan de Mitterrand, la « fracture sociale » de Chirac, la « rupture » de Sarkozy.",W("Jacques Chaban-Delmas")),
  N("En quelle année le Royaume-Uni entre-t-il dans la CEE ?",1973,"Avec l'Irlande et le Danemark.",W("Premier élargissement des Communautés européennes")),
  Q("Quel bâtiment parisien porte le nom de Pompidou ?",["Le centre d'art de Beaubourg","La Bibliothèque nationale","L'Opéra Bastille","La Grande Arche"],0,"Inauguré en 1977.",W("Centre Pompidou")),
  Q("Quelle particularité a la fin de la présidence Pompidou ?",["Il meurt en fonction","Il démissionne","Il est battu","Il est destitué"],0,"Le 2 avril 1974, le seul cas sous la Vᵉ.",sPom),
  Q(R+"en 1969 comme en 1974, qui assure l'intérim de la présidence ?",["Le président du Sénat","Le Premier ministre","Le président de l'Assemblée","Le plus âgé des ministres"],0,"Alain Poher l'a fait deux fois.",W("Alain Poher")),
 ]),
]

# ===================== GISCARD =====================
sVGE=W("Valéry Giscard d'Estaing")
vge = [
L("vge-1","Giscard : la « société libérale avancée »", P(
 "<b>Valéry Giscard d'Estaing</b>, ancien ministre des Finances, est élu en <b>mai 1974</b> face à <b>François Mitterrand</b>, avec environ <b>50,8 %</b> des voix, l'élection la plus serrée de la Vᵉ. À <b>48 ans</b>, il est alors le plus jeune président de la Vᵉ République. Il veut un style moderne : il remonte les Champs-Élysées à pied, joue de l'accordéon, s'invite à dîner chez des Français.",
 "Son début de septennat est marqué par des réformes de société. La <b>majorité</b> passe de 21 à <b>18 ans</b> (1974). La loi défendue par la ministre de la Santé <b>Simone Veil</b> dépénalise l'<b>interruption volontaire de grossesse</b> (IVG) en <b>1975</b>, après des débats très durs à l'Assemblée. Le <b>divorce par consentement mutuel</b> est créé, ainsi que le <b>collège unique</b>. Désormais, 60 députés ou sénateurs peuvent saisir le <b>Conseil constitutionnel</b>.",
 "Mais le <b>choc pétrolier</b> fait monter le chômage et l'inflation. Son Premier ministre <b>Jacques Chirac</b> démissionne avec fracas en 1976 ; <b>Raymond Barre</b> le remplace. Sur la scène internationale, Giscard réunit à <b>Rambouillet</b> en 1975 les dirigeants des grandes puissances, ancêtre du <b>G7</b>, et crée avec le chancelier <b>Helmut Schmidt</b> le système monétaire européen. Affaibli par l'affaire des <b>diamants de Bokassa</b>, il est battu en <b>1981</b>. Il meurt en 2020.",
 K("Élu en 1974 face à Mitterrand (environ 50,8 %), à 48 ans. Majorité à 18 ans (1974). Loi Veil sur l'IVG (1975). Divorce par consentement mutuel. Collège unique. Saisine du Conseil constitutionnel par 60 parlementaires. Choc pétrolier ; Chirac démissionne (1976), Barre lui succède. Rambouillet (1975), ancêtre du G7. Diamants de Bokassa. Battu en 1981.")),
 [sVGE, W("Loi Veil")],
 [N("En quelle année Giscard est-il élu président ?",1974,"",sVGE),
  Q("Qui Giscard bat-il de justesse en 1974 ?",["François Mitterrand","Jacques Chirac","Jacques Chaban-Delmas","Georges Marchais"],0,"Avec environ 50,8 % des voix.",W("Élection présidentielle française de 1974")),
  Q("À quel âge passe la majorité en 1974 ?",["18 ans","16 ans","20 ans","21 ans"],0,"Elle était à 21 ans.",W("Majorité civile en France")),
  Q("Quelle ministre défend la loi sur l'IVG en 1975 ?",["Simone Veil","Françoise Giroud","Édith Cresson","Gisèle Halimi"],0,"Gisèle Halimi est une avocate militante.",W("Loi Veil")),
  Q("Quelle forme de divorce est créée en 1975 ?",["Le divorce par consentement mutuel","Le divorce pour faute","Le divorce religieux","Le divorce par tirage au sort"],0,"",sVGE),
  Q("Quel Premier ministre démissionne en 1976 ?",["Jacques Chirac","Raymond Barre","Pierre Messmer","Michel Rocard"],0,"Remplacé par Raymond Barre.",W("Raymond Barre")),
  Q("De quel groupe le sommet de Rambouillet (1975) est-il l'ancêtre ?",["Le G7","L'OTAN","L'ONU","L'OMC"],0,"",W("Groupe des sept (économie)")),
  Q("Quelle affaire affaiblit Giscard à la fin de son mandat ?",["L'affaire des diamants de Bokassa","L'affaire Dreyfus","Le Watergate","L'affaire Clearstream"],0,"Des diamants offerts par l'empereur de Centrafrique.",W("Affaire des diamants")),
  Q(R+"avant 1974, seuls quatre hauts responsables pouvaient saisir le Conseil constitutionnel. Que change l'ouverture à 60 parlementaires ?",["L'opposition peut désormais contester une loi","Le président ne peut plus saisir le Conseil","Les citoyens peuvent saisir directement le Conseil","Le Conseil est supprimé"],0,"Une réforme qui renforce le contrôle des lois. Les citoyens n'y accéderont qu'en 2010 avec la QPC.",W("Conseil constitutionnel (France)")),
 ]),
]

# ===================== MITTERRAND =====================
sMit=W("François Mitterrand")
mit = [
L("mit-1","1981 : la gauche au pouvoir", P(
 "Le <b>10 mai 1981</b>, <b>François Mitterrand</b> bat Giscard avec environ <b>51,8 %</b> des voix. C'est le premier président de gauche de la Vᵉ République. Sa victoire est fêtée place de la Bastille ; le 21 mai, il se rend seul au <b>Panthéon</b>, une rose à la main.",
 "Les premières années sont riches en réformes. Défendue par le garde des Sceaux <b>Robert Badinter</b>, la loi d'<b>abolition de la peine de mort</b> est adoptée en <b>1981</b>. Viennent ensuite la <b>retraite à 60 ans</b>, la <b>cinquième semaine</b> de congés payés et les <b>39 heures</b> (1982), de grandes <b>nationalisations</b>, la fin du monopole d'État sur la radio (<b>radios libres</b>), et les <b>lois de décentralisation</b> de Gaston Defferre (1982). Le ministre de la Culture <b>Jack Lang</b> crée la <b>Fête de la musique</b> en 1982.",
 "Mais la relance creuse les déficits et l'inflation. En <b>1983</b>, le gouvernement opère le « <b>tournant de la rigueur</b> » pour rester dans le système monétaire européen. En 1984, le jeune <b>Laurent Fabius</b> devient, à 37 ans, Premier ministre.",
 K("10 mai 1981 : Mitterrand élu (environ 51,8 %), premier président de gauche de la Vᵉ. Rose au Panthéon. Abolition de la peine de mort (1981, Badinter). Retraite à 60 ans, 5ᵉ semaine de congés, 39 heures, nationalisations, radios libres, décentralisation (Defferre). Fête de la musique (Jack Lang, 1982). Tournant de la rigueur (1983).")),
 [sMit, W("Abolition de la peine de mort en France")],
 [Q("Quel jour Mitterrand est-il élu ?",["Le 10 mai 1981","Le 14 juillet 1981","Le 1ᵉʳ mai 1981","Le 10 mai 1988"],0,"",W("Élection présidentielle française de 1981")),
  Q("Qui Mitterrand bat-il en 1981 ?",["Valéry Giscard d'Estaing","Jacques Chirac","Raymond Barre","Georges Pompidou"],0,"",W("Élection présidentielle française de 1981")),
  Q("Quel ministre défend l'abolition de la peine de mort ?",["Robert Badinter","Jack Lang","Laurent Fabius","Pierre Mauroy"],0,"",W("Robert Badinter")),
  N("En quelle année la peine de mort est-elle abolie en France ?",1981,"",W("Abolition de la peine de mort en France")),
  Q("À quel âge la retraite est-elle fixée en 1982 ?",["60 ans","65 ans","55 ans","62 ans"],0,"",sMit),
  Q("Quelle fête crée Jack Lang en 1982 ?",["La Fête de la musique","Les Journées du patrimoine","La Nuit blanche","Le Printemps des poètes"],0,"Le 21 juin.",W("Fête de la musique")),
  Q("Comment appelle-t-on le changement de politique économique de 1983 ?",["Le tournant de la rigueur","La nouvelle société","La fracture sociale","La relance keynésienne"],0,"",W("Tournant de la rigueur")),
  Q("Quel ministre porte les lois de décentralisation de 1982 ?",["Gaston Defferre","Michel Rocard","Pierre Bérégovoy","Lionel Jospin"],0,"",W("Lois Defferre")),
  Q(R+"en 1981-1982, la France relance sa consommation alors que ses voisins pratiquent la rigueur. Que risque-t-il de se passer ?",["Les Français achètent beaucoup de produits importés : le déficit commercial se creuse","Les exportations françaises explosent","Le franc s'apprécie fortement","L'inflation disparaît"],0,"C'est ce qui se produit, d'où les dévaluations et le tournant de 1983.",W("Tournant de la rigueur")),
 ]),
L("mit-2","Deux septennats, cohabitations et grands travaux", P(
 "En <b>1986</b>, la droite gagne les législatives : c'est la première <b>cohabitation</b>, avec <b>Jacques Chirac</b> à Matignon. Mitterrand est pourtant <b>réélu en 1988</b> face à Chirac. Son gouvernement Rocard crée le <b>RMI</b> (revenu minimum d'insertion). En <b>1991</b>, <b>Édith Cresson</b> devient la première femme Première ministre. En <b>1992</b>, le traité de <b>Maastricht</b> est approuvé de justesse par référendum (environ 51 %). Une seconde cohabitation suit avec <b>Édouard Balladur</b> (1993-1995).",
 "Mitterrand laisse une marque dans Paris avec ses « <b>grands travaux</b> » : la <b>pyramide du Louvre</b> de l'architecte <b>Ieoh Ming Pei</b> (1989), la <b>Grande Arche</b> de la Défense, l'<b>Opéra Bastille</b>, l'Institut du monde arabe et la <b>Bibliothèque nationale de France</b>, qui porte son nom.",
 "La fin de sa présidence est assombrie : il révèle l'existence de sa fille cachée, <b>Mazarine</b>, son passé à <b>Vichy</b> (il avait reçu la francisque avant de rejoindre la Résistance) fait polémique, et l'on apprend qu'il cachait un <b>cancer</b> depuis 1981. Il est resté <b>quatorze ans</b> au pouvoir, le plus long mandat de la Vᵉ République. Il meurt le <b>8 janvier 1996</b>.",
 K("Première cohabitation (1986, Chirac). Réélu en 1988 face à Chirac. RMI (1988). Édith Cresson, première femme Première ministre (1991). Maastricht approuvé de justesse (1992). Cohabitation Balladur (1993-1995). Grands travaux : pyramide du Louvre (Pei, 1989), Grande Arche, Opéra Bastille, BnF. Mazarine, passé vichyste, cancer caché. 14 ans au pouvoir. Mort en 1996.")),
 [sMit, W("Grands travaux de François Mitterrand")],
 [Q("Qui est Premier ministre de la première cohabitation, en 1986 ?",["Jacques Chirac","Édouard Balladur","Lionel Jospin","Michel Rocard"],0,"",W("Cohabitation (politique)")),
  Q("Qui Mitterrand bat-il en 1988 ?",["Jacques Chirac","Raymond Barre","Valéry Giscard d'Estaing","Jean-Marie Le Pen"],0,"",W("Élection présidentielle française de 1988")),
  Q("Quel dispositif crée le gouvernement Rocard en 1988 ?",["Le RMI","Le RSA","La CSG seule","Les 35 heures"],0,"Le RSA le remplacera en 2009.",W("Revenu minimum d'insertion")),
  Q("Qui est la première femme Première ministre en France ?",["Édith Cresson","Élisabeth Borne","Simone Veil","Ségolène Royal"],0,"En 1991. Élisabeth Borne sera la deuxième, en 2022.",W("Édith Cresson")),
  Q("Avec quel score le traité de Maastricht est-il approuvé en 1992 ?",["Environ 51 %","Environ 80 %","Environ 65 %","Il est rejeté"],0,"Une victoire de justesse.",W("Référendum français sur le traité de Maastricht")),
  Q("Quel architecte conçoit la pyramide du Louvre ?",["Ieoh Ming Pei","Renzo Piano","Jean Nouvel","Frank Gehry"],0,"Inaugurée en 1989.",W("Pyramide du Louvre")),
  Q("Laquelle de ces constructions fait partie des grands travaux de Mitterrand ?",["La Grande Arche de la Défense","La tour Montparnasse","Le Centre Pompidou","La tour Eiffel"],0,"",W("Grands travaux de François Mitterrand")),
  N("Combien d'années Mitterrand est-il resté président ?",14,"Le plus long mandat de la Vᵉ.",sMit),
  Q("Quelle maladie Mitterrand a-t-il cachée pendant presque toute sa présidence ?",["Un cancer","Le diabète","La maladie de Parkinson","Une tuberculose"],0,"Diagnostiqué dès 1981.",sMit),
 ]),
]

# ===================== CHIRAC =====================
sChi=W("Jacques Chirac")
chi = [
L("chi-1","Chirac, de la mairie de Paris à l'Élysée", P(
 "<b>Jacques Chirac</b> a fait toute sa carrière en politique : Premier ministre de Giscard (1974-1976), puis de la cohabitation (1986-1988), <b>maire de Paris</b> de 1977 à 1995. Après deux échecs, il est élu président en <b>1995</b> face à <b>Lionel Jospin</b>, en promettant de réduire la « <b>fracture sociale</b> ».",
 "Dès 1995, il reprend les <b>essais nucléaires</b> en Polynésie, ce qui provoque des protestations dans le monde entier. Le <b>16 juillet 1995</b>, il reconnaît, lors de la commémoration de la rafle du <b>Vél' d'Hiv</b>, la responsabilité de l'État français dans la déportation des Juifs, ce qu'aucun président n'avait fait. En 1996, il annonce la fin du <b>service militaire</b> obligatoire.",
 "En <b>1997</b>, il <b>dissout</b> l'Assemblée par calcul, mais la gauche gagne : il doit cohabiter cinq ans avec <b>Lionel Jospin</b>. Ce gouvernement instaure les <b>35 heures</b>, le <b>PACS</b> (1999) et la couverture maladie universelle. En 2000, le référendum sur le <b>quinquennat</b> réduit le mandat présidentiel à cinq ans.",
 K("Premier ministre (1974-1976, 1986-1988), maire de Paris (1977-1995). Élu en 1995 face à Jospin (« fracture sociale »). Reprise des essais nucléaires (1995). Discours du Vél' d'Hiv (16 juillet 1995). Fin du service militaire (annoncée en 1996). Dissolution ratée (1997) : cohabitation Jospin : 35 heures, PACS (1999), CMU. Quinquennat (2000).")),
 [sChi],
 [Q("De quelle ville Chirac est-il maire de 1977 à 1995 ?",["Paris","Lyon","Bordeaux","Marseille"],0,"",sChi),
  Q("Sur quel thème Chirac fait-il campagne en 1995 ?",["La fracture sociale","La rupture","Le changement, c'est maintenant","La nouvelle société"],0,"",W("Élection présidentielle française de 1995")),
  Q("Qui Chirac bat-il au second tour de 1995 ?",["Lionel Jospin","Édouard Balladur","Jean-Marie Le Pen","Ségolène Royal"],0,"Balladur est éliminé au premier tour.",W("Élection présidentielle française de 1995")),
  Q("Que reconnaît Chirac dans son discours du 16 juillet 1995 ?",["La responsabilité de l'État français dans la déportation des Juifs","La victoire de 1945","L'indépendance de l'Algérie","La fin de la guerre froide"],0,"Lors de la commémoration de la rafle du Vél' d'Hiv.",W("Discours de Jacques Chirac du 16 juillet 1995 au Vélodrome d'Hiver")),
  Q("Quelle décision de 1995 provoque des protestations internationales ?",["La reprise des essais nucléaires","La sortie de l'OTAN","La fin de l'euro","La fermeture des frontières"],0,"En Polynésie française.",sChi),
  Q("Quelle obligation Chirac supprime-t-il ?",["Le service militaire","Le vote","L'école jusqu'à 16 ans","Le permis de conduire"],0,"Annoncé en 1996.",W("Service national en France")),
  Q("Quel accord de vie commune est créé en 1999 sous Jospin ?",["Le PACS","Le mariage pour tous","Le divorce par consentement mutuel","Le concubinage légal"],0,"Pacte civil de solidarité.",W("Pacte civil de solidarité")),
  Q("Quelle durée du travail le gouvernement Jospin instaure-t-il ?",["35 heures","39 heures","40 heures","32 heures"],0,"",W("Réforme des 35 heures en France")),
  Q(R+"en 1997, Chirac dissout l'Assemblée alors qu'il y a une majorité. Que lui coûte ce pari perdu ?",["Cinq ans de cohabitation avec la gauche","Sa démission immédiate","Un référendum","Rien du tout"],0,"Un exemple célèbre de dissolution qui se retourne contre son auteur.",W("Élections législatives françaises de 1997")),
 ]),
L("chi-2","2002, l'Irak et le « non » de 2005", P(
 "Le <b>21 avril 2002</b>, coup de tonnerre : le candidat d'extrême droite <b>Jean-Marie Le Pen</b> élimine Lionel Jospin au premier tour. Des manifestations massives ont lieu, et Chirac est réélu avec environ <b>82 %</b> des voix, un score inédit. C'est le premier mandat de <b>cinq ans</b>.",
 "En <b>2003</b>, Chirac refuse de suivre les États-Unis dans la <b>guerre d'Irak</b>. Le <b>14 février 2003</b>, son ministre des Affaires étrangères, <b>Dominique de Villepin</b>, prononce à l'ONU un discours contre la guerre, applaudi dans la salle, ce qui est rare.",
 "En <b>2005</b>, les Français rejettent par <b>référendum</b> le traité établissant une <b>Constitution européenne</b>, avec environ <b>55 %</b> de « non ». Après sa présidence, Chirac est condamné en <b>2011</b> pour une affaire d'emplois fictifs à la mairie de Paris : c'est le premier ancien président de la Vᵉ condamné par la justice. Très populaire dans ses dernières années, il meurt le <b>26 septembre 2019</b>.",
 K("21 avril 2002 : Le Pen élimine Jospin au premier tour ; Chirac réélu avec environ 82 %. Refus de la guerre d'Irak (2003) ; discours de Villepin à l'ONU (14 février 2003). Référendum de 2005 : « non » à la Constitution européenne (environ 55 %). Condamné en 2011 (emplois fictifs), premier ancien président condamné. Mort en 2019.")),
 [sChi, W("Élection présidentielle française de 2002")],
 [Q("Qui affronte Chirac au second tour de 2002 ?",["Jean-Marie Le Pen","Lionel Jospin","Marine Le Pen","François Bayrou"],0,"",W("Élection présidentielle française de 2002")),
  Q("Pourquoi le 21 avril 2002 est-il resté dans les mémoires ?",["L'extrême droite élimine le Premier ministre socialiste au premier tour","Chirac perd l'élection","L'euro entre en circulation","La France gagne la Coupe du monde"],0,"",W("Élection présidentielle française de 2002")),
  Q("Avec quel score environ Chirac est-il réélu en 2002 ?",["82 %","52 %","65 %","99 %"],0,"",W("Élection présidentielle française de 2002")),
  Q("Quelle guerre Chirac refuse-t-il de soutenir en 2003 ?",["La guerre d'Irak","La guerre d'Afghanistan","La guerre du Kosovo","La guerre du Golfe de 1991"],0,"",W("Opposition à la guerre d'Irak")),
  Q("Qui prononce le discours français contre la guerre à l'ONU le 14 février 2003 ?",["Dominique de Villepin","Alain Juppé","Jean-Pierre Raffarin","Nicolas Sarkozy"],0,"",W("Dominique de Villepin")),
  N("En quelle année les Français rejettent-ils la Constitution européenne ?",2005,"Avec environ 55 % de « non ».",W("Référendum français sur le traité établissant une constitution pour l'Europe")),
  Q("Quelle est la particularité de la condamnation de Chirac en 2011 ?",["C'est le premier ancien président de la Vᵉ condamné","Il est condamné à la prison ferme","Il est condamné par contumace","Il est condamné à l'étranger"],0,"Pour des emplois fictifs à la mairie de Paris ; peine avec sursis.",sChi),
  Q(R+"en 2002, Jospin obtient environ 16,2 % et Le Pen environ 16,9 % au premier tour, avec 16 candidats en lice. Quelle leçon les politologues en tirent-ils souvent ?",["La dispersion des candidatures d'un même camp peut éliminer son favori","Le premier tour ne compte pas","Les sondages sont toujours exacts","Le président sortant est toujours éliminé"],0,"Plusieurs candidats de gauche s'étaient présentés.",W("Élection présidentielle française de 2002")),
 ]),
]

# ===================== SARKOZY =====================
sSar=W("Nicolas Sarkozy")
sar = [
L("sar-1","Nicolas Sarkozy, l'« hyperprésident »", P(
 "Ancien ministre de l'Intérieur, <b>Nicolas Sarkozy</b> est élu en <b>2007</b> face à la socialiste <b>Ségolène Royal</b>, première femme qualifiée au second tour. Il promet la « <b>rupture</b> » et le « travailler plus pour gagner plus ». Très présent sur tous les sujets, il est surnommé l'« <b>hyperprésident</b> ». En 2008, il épouse la chanteuse <b>Carla Bruni</b> : c'est la première fois qu'un président se marie pendant son mandat.",
 "La <b>crise financière de 2008</b> domine son quinquennat. La <b>réforme constitutionnelle de 2008</b> limite le président à deux mandats consécutifs et crée la <b>question prioritaire de constitutionnalité</b> (QPC), qui permet à tout justiciable de contester une loi. En 2009, la France réintègre le <b>commandement intégré de l'OTAN</b>. En 2010, l'âge légal de départ à la retraite passe de 60 à <b>62 ans</b>. En 2011, la France intervient en <b>Libye</b> contre le régime de Kadhafi.",
 "Il est battu en <b>2012</b> par François Hollande. Après son mandat, il est rattrapé par plusieurs affaires judiciaires : condamné définitivement en <b>2024</b> dans l'affaire dite « des écoutes », il porte un <b>bracelet électronique</b> début 2025, une première pour un ancien président. En septembre 2025, il est condamné en première instance à cinq ans de prison dans l'affaire du financement libyen et passe une vingtaine de jours en détention avant d'être remis en liberté dans l'attente de son procès en appel. Le <b>30 novembre 2026</b>, la cour d'appel de Paris le condamne à son tour à cinq ans de prison ferme, sans le renvoyer immédiatement en détention.",
 K("Élu en 2007 face à Ségolène Royal. « Rupture », « travailler plus pour gagner plus », « hyperprésident ». Mariage avec Carla Bruni (2008). Crise de 2008. Réforme constitutionnelle (2008) : deux mandats max, QPC. Retour dans le commandement intégré de l'OTAN (2009). Retraite à 62 ans (2010). Libye (2011). Battu en 2012. Condamnations : bracelet électronique (2025), affaire libyenne : cinq ans de prison en première instance (2025), peine confirmée en appel (30 nov. 2026).")),
 [sSar],
 [Q("Qui Sarkozy bat-il en 2007 ?",["Ségolène Royal","François Hollande","Lionel Jospin","François Bayrou"],0,"",W("Élection présidentielle française de 2007")),
  Q("Quel slogan est associé à la campagne de Sarkozy en 2007 ?",["« Travailler plus pour gagner plus »","« Le changement, c'est maintenant »","« La France forte » seulement en 2012","« Changer la vie »"],0,"« Le changement, c'est maintenant » est celui de Hollande en 2012.",W("Élection présidentielle française de 2007")),
  Q("Quel surnom désigne le style de Sarkozy ?",["L'hyperprésident","Le président normal","Le Sphinx","Le Tigre"],0,"Le « président normal » est Hollande ; le Sphinx, Mitterrand.",sSar),
  Q("Qui Sarkozy épouse-t-il en 2008 ?",["Carla Bruni","Cécilia Attias","Valérie Trierweiler","Rachida Dati"],0,"",W("Carla Bruni")),
  Q("Que crée la réforme constitutionnelle de 2008 ?",["La question prioritaire de constitutionnalité (QPC)","Le quinquennat","L'élection du président au suffrage universel","Le 49.3"],0,"Elle limite aussi le président à deux mandats consécutifs.",W("Question prioritaire de constitutionnalité")),
  N("À quel âge la réforme de 2010 porte-t-elle l'âge légal de la retraite ?",62,"Il était de 60 ans.",W("Réforme des retraites en France en 2010"),unit="ans"),
  N("En quelle année la France réintègre-t-elle le commandement intégré de l'OTAN ?",2009,"De Gaulle l'avait quitté en 1966.",W("Relations entre la France et l'OTAN")),
  Q("Qui bat Sarkozy en 2012 ?",["François Hollande","Ségolène Royal","Marine Le Pen","Emmanuel Macron"],0,"",W("Élection présidentielle française de 2012")),
  Q("Quelle première judiciaire concerne Sarkozy en 2025 ?",["Premier ancien président à porter un bracelet électronique","Premier président destitué","Premier président jugé à l'étranger","Premier président à se défendre seul"],0,"Après sa condamnation définitive dans l'affaire des écoutes.",sSar),
 ]),
]

# ===================== HOLLANDE =====================
sHol=W("François Hollande")
hol = [
L("hol-1","François Hollande, le « président normal »", P(
 "<b>François Hollande</b>, ancien premier secrétaire du Parti socialiste, est élu en <b>2012</b> face à Nicolas Sarkozy, avec le slogan « <b>Le changement, c'est maintenant</b> ». Il se veut un « <b>président normal</b> ». En <b>2013</b>, la loi portée par la ministre de la Justice <b>Christiane Taubira</b> ouvre le <b>mariage aux couples de même sexe</b>, après des mois de manifestations. La même année, il envoie l'armée au <b>Mali</b> contre des groupes djihadistes (opération <b>Serval</b>).",
 "<b>2015</b> est l'année des <b>attentats</b>. Le 7 janvier, la rédaction de <b>Charlie Hebdo</b> est décimée ; le 11 janvier, une immense <b>marche républicaine</b> réunit des millions de personnes. Le <b>13 novembre</b>, des attaques au <b>Stade de France</b>, sur des terrasses et au <b>Bataclan</b> font <b>130 morts</b> : l'<b>état d'urgence</b> est déclaré. En décembre 2015, Paris accueille la <b>COP21</b>, qui aboutit à l'<b>accord de Paris</b> sur le climat.",
 "La <b>loi Travail</b> (2016) provoque de longues manifestations. Très impopulaire, Hollande annonce le <b>1ᵉʳ décembre 2016</b> qu'il ne se représentera pas : c'est le premier président de la Vᵉ à renoncer à briguer un second mandat.",
 K("Élu en 2012 face à Sarkozy : « Le changement, c'est maintenant », « président normal ». Mariage pour tous (loi Taubira, 2013). Mali, opération Serval (2013). 2015 : Charlie Hebdo (7 janvier), marche républicaine (11 janvier), 13 novembre (130 morts), état d'urgence. COP21 et accord de Paris (décembre 2015). Loi Travail (2016). Renonce à se représenter (1ᵉʳ décembre 2016), une première.")),
 [sHol],
 [Q("Quel slogan porte Hollande en 2012 ?",["« Le changement, c'est maintenant »","« La France forte »","« En marche ! »","« Changer la vie »"],0,"",W("Élection présidentielle française de 2012")),
  Q("Quelle ministre porte la loi sur le mariage pour tous ?",["Christiane Taubira","Najat Vallaud-Belkacem","Ségolène Royal","Marisol Touraine"],0,"",W("Loi ouvrant le mariage aux couples de personnes de même sexe")),
  N("En quelle année le mariage pour tous est-il adopté ?",2013,"",W("Loi ouvrant le mariage aux couples de personnes de même sexe")),
  Q("Dans quel pays la France intervient-elle en 2013 avec l'opération Serval ?",["Le Mali","La Libye","La Syrie","L'Afghanistan"],0,"",W("Opération Serval")),
  Q("Quel journal est visé par l'attentat du 7 janvier 2015 ?",["Charlie Hebdo","Le Monde","Libération","Le Canard enchaîné"],0,"",W("Attentat contre Charlie Hebdo")),
  Q("Combien de morts font les attentats du 13 novembre 2015 ?",["130","13","1 300","30"],0,"Au Stade de France, sur des terrasses et au Bataclan.",W("Attentats du 13 novembre 2015 en France")),
  Q("Quel accord est conclu à la COP21 en décembre 2015 ?",["L'accord de Paris sur le climat","Le protocole de Kyoto","Le traité de Lisbonne","L'accord de Schengen"],0,"Le protocole de Kyoto date de 1997.",W("Accord de Paris sur le climat")),
  Q("Quelle est la particularité de la fin du mandat de Hollande ?",["Il est le premier président de la Vᵉ à renoncer à se représenter","Il démissionne","Il est battu au premier tour","Il meurt en fonction"],0,"Annonce du 1ᵉʳ décembre 2016.",sHol),
  Q(R+"pourquoi l'état d'urgence, déclaré après le 13 novembre, suscite-t-il des débats ?",["Il renforce les pouvoirs de la police au détriment de certaines libertés","Il suspend les élections","Il supprime le Parlement","Il interdit les manifestations sportives seulement"],0,"Perquisitions et assignations à résidence sans juge, prolongé jusqu'en 2017.",W("État d'urgence en France")),
 ]),
]

# ===================== MACRON =====================
sMac=W("Emmanuel Macron")
mac = [
L("mac-1","Macron : 2017-2022", P(
 "Ancien banquier et ministre de l'Économie de Hollande, <b>Emmanuel Macron</b> fonde en 2016 son mouvement, <b>En marche</b>, qu'il dit « ni de droite ni de gauche ». Élu en <b>2017</b> face à <b>Marine Le Pen</b>, il devient à <b>39 ans</b> le plus jeune président de l'histoire de France. Ses premiers Premiers ministres sont <b>Édouard Philippe</b> puis <b>Jean Castex</b>.",
 "À partir de <b>novembre 2018</b>, le mouvement des <b>Gilets jaunes</b>, né d'une hausse des taxes sur les carburants, bloque des ronds-points tous les samedis pendant des mois. Macron répond par des mesures sociales et un « <b>grand débat national</b> ». En 2019, l'incendie de <b>Notre-Dame de Paris</b> bouleverse le pays.",
 "En <b>mars 2020</b>, face à la pandémie de <b>Covid-19</b>, il annonce un <b>confinement</b> général de la population, à partir du 17 mars. L'État finance massivement le chômage partiel, selon la formule du « <b>quoi qu'il en coûte</b> ».",
 K("En marche (2016). Élu en 2017 face à Marine Le Pen, à 39 ans : plus jeune président. Premiers ministres : Philippe, Castex. Gilets jaunes (novembre 2018), grand débat. Incendie de Notre-Dame (2019). Covid : confinement le 17 mars 2020, « quoi qu'il en coûte ».")),
 [sMac],
 [Q("Comment s'appelle le mouvement fondé par Macron en 2016 ?",["En marche","Les Républicains","La France insoumise","Renaissance dès 2016"],0,"Il deviendra Renaissance en 2022.",W("Renaissance (parti)")),
  N("À quel âge Macron est-il élu en 2017 ?",39,"Le plus jeune président de l'histoire de France.",sMac,unit="ans"),
  Q("Qui Macron affronte-t-il au second tour en 2017 ?",["Marine Le Pen","François Fillon","Jean-Luc Mélenchon","Benoît Hamon"],0,"",W("Élection présidentielle française de 2017")),
  Q("Qui est le premier Premier ministre de Macron ?",["Édouard Philippe","Jean Castex","Élisabeth Borne","Gabriel Attal"],0,"",W("Édouard Philippe")),
  Q("Qu'est-ce qui déclenche le mouvement des Gilets jaunes ?",["Une hausse des taxes sur les carburants","La réforme des retraites","Le mariage pour tous","Le confinement"],0,"En novembre 2018.",W("Mouvement des Gilets jaunes")),
  Q("Quelle réponse Macron organise-t-il face aux Gilets jaunes ?",["Un grand débat national","Une dissolution","Un référendum","Une démission"],0,"",W("Grand débat national")),
  Q("Quel monument brûle en avril 2019 ?",["Notre-Dame de Paris","La tour Eiffel","Le Louvre","L'Arc de triomphe"],0,"",W("Incendie de Notre-Dame de Paris")),
  Q("Quand commence le premier confinement ?",["Le 17 mars 2020","Le 1ᵉʳ janvier 2020","Le 14 juillet 2020","Le 11 mai 2020"],0,"Le 11 mai 2020 est la date du déconfinement.",W("Confinement de 2020 en France")),
  Q(R+"pourquoi l'État paie-t-il massivement le chômage partiel pendant le confinement ?",["Pour éviter les licenciements et garder les salariés liés à leur entreprise","Pour augmenter les impôts","Pour faire baisser la dette","Parce que les entreprises l'exigent légalement"],0,"Au prix d'une forte hausse de la dette publique.",W("Chômage partiel")),
 ]),
L("mac-2","Macron : le second mandat", P(
 "En <b>2022</b>, Macron est réélu face à Marine Le Pen avec environ <b>58,5 %</b> des voix : c'est le premier président réélu hors cohabitation depuis l'instauration du suffrage universel direct. Aux législatives, il n'obtient qu'une majorité relative. <b>Élisabeth Borne</b>, deuxième femme Première ministre, fait adopter en <b>2023</b>, grâce au <b>49.3</b>, la <b>réforme des retraites</b> qui porte l'âge légal à <b>64 ans</b>, malgré des mois de manifestations. En 2024, <b>Gabriel Attal</b> devient, à 34 ans, le plus jeune Premier ministre de la Vᵉ.",
 "Le <b>9 juin 2024</b>, au soir des élections européennes remportées par le Rassemblement national, Macron <b>dissout</b> l'Assemblée nationale. Les législatives donnent une Assemblée sans majorité, divisée en trois blocs. L'été, Paris accueille les <b>Jeux olympiques</b> ; en décembre, <b>Notre-Dame</b> rouvre ses portes.",
 "Commence une période d'instabilité. <b>Michel Barnier</b> est renversé par une <b>motion de censure</b> le 4 décembre 2024, une première depuis 1962. <b>François Bayrou</b> tombe en septembre 2025 sur un vote de confiance. <b>Sébastien Lecornu</b> est nommé le 9 septembre 2025, démissionne le 6 octobre, puis est reconduit quatre jours plus tard. Le mandat de Macron s'achève en 2027 ; il ne peut pas se représenter.",
 K("Réélu en 2022 face à Le Pen (environ 58,5 %). Majorité relative. Élisabeth Borne : retraite à 64 ans par 49.3 (2023). Gabriel Attal, 34 ans, plus jeune Premier ministre (2024). Dissolution du 9 juin 2024, Assemblée sans majorité. JO de Paris, réouverture de Notre-Dame. Barnier censuré (4 décembre 2024, une première depuis 1962), Bayrou (2025), Lecornu (nommé le 9 septembre 2025, reconduit en octobre). Fin du mandat en 2027.")),
 [sMac, W("Dissolution de l'Assemblée nationale française de 2024")],
 [Q("Face à qui Macron est-il réélu en 2022 ?",["Marine Le Pen","Éric Zemmour","Jean-Luc Mélenchon","Valérie Pécresse"],0,"",W("Élection présidentielle française de 2022")),
  N("À quel âge la réforme de 2023 porte-t-elle l'âge légal de la retraite ?",64,"",W("Réforme des retraites en France en 2023"),unit="ans"),
  Q("Grâce à quel article la réforme des retraites de 2023 est-elle adoptée ?",["Le 49.3","L'article 16","L'article 12","L'article 89"],0,"",W("Réforme des retraites en France en 2023")),
  Q("Qui devient en 2024 le plus jeune Premier ministre de la Vᵉ République ?",["Gabriel Attal","Laurent Fabius","Jacques Chirac","Sébastien Lecornu"],0,"À 34 ans ; Fabius l'était à 37 ans en 1984.",W("Gabriel Attal")),
  Q("Quel événement suit immédiatement les élections européennes du 9 juin 2024 ?",["La dissolution de l'Assemblée nationale","La démission du président","Un référendum","Un remaniement du Sénat"],0,"",W("Dissolution de l'Assemblée nationale française de 2024")),
  Q("Quel Premier ministre est renversé par une motion de censure le 4 décembre 2024 ?",["Michel Barnier","François Bayrou","Gabriel Attal","Élisabeth Borne"],0,"",W("Michel Barnier")),
  Q("Avant décembre 2024, à quand remontait la dernière motion de censure adoptée ?",["1962","1986","2005","1995"],0,"Contre le gouvernement Pompidou, à propos de l'élection du président au suffrage universel.",W("Motion de censure")),
  Q("Qui est nommé Premier ministre le 9 septembre 2025 ?",["Sébastien Lecornu","François Bayrou","Bruno Le Maire","Gérald Darmanin"],0,"Il démissionne le 6 octobre et est reconduit quatre jours plus tard.",W("Sébastien Lecornu")),
  Q(R+"après la dissolution de 2024, aucun bloc n'a la majorité à l'Assemblée. Quelle conséquence est la plus probable ?",["Des gouvernements fragiles, à la merci d'une motion de censure","Une majorité absolue pour le président","La suppression de l'Assemblée","Le retour du septennat"],0,"Trois Premiers ministres se succèdent en un an.",W("Motion de censure")),
  O("Range ces Premiers ministres de Macron dans l'ordre.",["Édouard Philippe","Jean Castex","Élisabeth Borne","Gabriel Attal","Michel Barnier","François Bayrou"],"2017, 2020, 2022, janvier 2024, septembre 2024, décembre 2024.",W("Premier ministre français")),
 ]),
]

POL_IMG = {
 "dg-1":[IMG("Charles de Gaulle 1961 (crop).jpg","Charles de Gaulle en 1961, lors d'une visite en Allemagne.","Egon Steiner, Bundesarchiv, CC BY-SA 3.0 de")],
 "ve-1":[IMG("Palais Bourbon, Paris 7e, NW View 140402 1.jpg","Le Palais Bourbon, siège de l'Assemblée nationale, à Paris.")],
 "pom-1":[IMG("George Pompidou, May 1973.jpg","Georges Pompidou en mai 1973 (photo de la Maison-Blanche).")],
 "vge-1":[IMG("Valéry Giscard d’Estaing 1978.jpg","Valéry Giscard d'Estaing en 1978 (photo de la Maison-Blanche).")],
 "mit-1":[IMG("François Mitterrand, 1984.jpg","François Mitterrand en 1984.","Gino Zamboni, Communautés européennes, CC BY 4.0")],
 "chi-1":[IMG("Jacques Chirac (1997) (cropped).jpg","Jacques Chirac en 1997.","Christian Lambiotte, Communautés européennes, CC BY 4.0")],
 "sar-1":[IMG("Nicolas Sarkozy in 2010.jpg","Nicolas Sarkozy en 2010.","European People's Party, CC BY 2.0")],
 "hol-1":[IMG("François Hollande - Janvier 2012.jpg","François Hollande en janvier 2012, pendant sa campagne.","Matthieu Riegler, CC BY 3.0")],
 "mac-1":[IMG("Emmanuel Macron June 2023.jpg","Emmanuel Macron en juin 2023.","Palácio do Planalto, CC BY 2.0")],
}
