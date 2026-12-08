# Sciences humaines (lot 11) : Marx sociologue, Simmel, Aron, Lévi-Strauss, Foucault.
# Œuvres de Lévi-Strauss, Foucault et Aron encore protégées : on les décrit sans les citer.
from gen_helpers import W, Q, N, T, O, P, K, L, IMG

R = "Raisonnement : "

marx_socio = [
L("mxs-1","Marx sociologue : classes et lutte des classes", P(
 "<b>Karl Marx</b> (1818-1883) est souvent présenté comme économiste, mais il est aussi l'un des pères de la sociologie. Pour lui, les <b>classes sociales</b> se définissent par leur place dans les <b>rapports de production</b> : la <b>bourgeoisie</b> possède les moyens de production (usines, machines), le <b>prolétariat</b> n'a que sa force de travail à vendre. Le <b>Manifeste du parti communiste</b> (1848), écrit avec <b>Engels</b>, affirme que l'histoire de toute société est l'histoire de <b>luttes de classes</b>.",
 "Marx distingue une classe qui existe objectivement par sa situation commune, la classe « <b>en soi</b> », et une classe qui prend conscience de ses intérêts et s'organise pour lutter, la classe « <b>pour soi</b> ». Dans <b>Le 18 Brumaire de Louis Bonaparte</b> (1852), il explique que les paysans parcellaires français, isolés les uns des autres, ne forment pas une classe pour soi : il les compare à un sac de pommes de terre.",
 "Selon lui, l'<b>infrastructure</b> économique conditionne la <b>superstructure</b> (droit, politique, religion, idées) et les idées dominantes d'une époque sont celles de la classe dominante. Il décrit aussi l'<b>aliénation</b> du travailleur, dépossédé du produit et du sens de son travail.",
 K("Classes définies par la place dans les rapports de production : bourgeoisie (moyens de production) et prolétariat (force de travail). Manifeste (1848, avec Engels) : la lutte des classes. Classe en soi et classe pour soi. Le 18 Brumaire (1852) : les paysans comme un « sac de pommes de terre ». Infrastructure et superstructure, idéologie dominante, aliénation.")),
 [W("Lutte des classes"), W("Karl Marx")],
 [Q("Comment Marx définit-il les classes sociales ?",["Par leur place dans les rapports de production","Par leur revenu uniquement","Par leur religion","Par leur lieu d'habitation"],0,"",W("Classe sociale")),
  Q("Que possède la bourgeoisie selon Marx ?",["Les moyens de production","Seulement sa force de travail","Des terres héritées du Moyen Âge","Des titres de noblesse"],0,"",W("Lutte des classes")),
  Q("Avec qui Marx écrit-il le Manifeste du parti communiste ?",["Friedrich Engels","Pierre-Joseph Proudhon","Lénine","Max Weber"],0,"",W("Manifeste du parti communiste")),
  N("En quelle année paraît le Manifeste du parti communiste ?",1848,"",W("Manifeste du parti communiste")),
  Q("Quelle différence y a-t-il entre classe « en soi » et classe « pour soi » ?",["La seconde a pris conscience de ses intérêts et s'organise","La première est plus riche","La seconde vit à la campagne","Aucune"],0,"",W("Classe sociale")),
  Q("À quoi Marx compare-t-il les paysans parcellaires français ?",["Un sac de pommes de terre","Une armée","Une ruche","Un troupeau"],0,"Ils sont isolés, sans organisation commune.",W("Le 18 Brumaire de Louis Bonaparte")),
  Q(R+"pourquoi, selon Marx, les paysans de 1850 ne forment-ils pas une classe « pour soi » ?",["Ils sont isolés et ne s'organisent pas collectivement","Ils sont trop riches","Ils sont trop peu nombreux","Ils vivent en ville"],0,"",W("Le 18 Brumaire de Louis Bonaparte")),
  Q("Qu'est-ce qui conditionne la superstructure selon Marx ?",["L'infrastructure économique","La religion","Le climat","Les grands hommes"],0,"",W("Infrastructure et superstructure")),
  Q("Que désigne l'aliénation du travailleur ?",["Il est dépossédé du produit et du sens de son travail","Il devient fou","Il quitte son pays","Il devient propriétaire"],0,"",W("Aliénation (Marx)")),
 ]),
]

simmel = [
L("sim-1","Georg Simmel : l'argent, la ville et l'étranger", P(
 "L'Allemand <b>Georg Simmel</b> (1858-1918), contemporain de Weber, veut étudier les <b>formes de socialisation</b> : les manières dont les individus entrent en relation (conflit, échange, domination, sociabilité), quel que soit leur contenu. Dans <b>Philosophie de l'argent</b> (1900), il montre que l'argent, moyen d'échange universel, rend les relations plus impersonnelles mais libère aussi l'individu des liens de dépendance personnelle.",
 "Dans « <b>Les grandes villes et la vie de l'esprit</b> » (1903), il explique que le citadin, assailli de stimulations, se protège par une attitude <b>blasée</b> et une <b>réserve</b> vis-à-vis des autres, mais gagne une liberté inconnue dans les petites communautés.",
 "Il décrit aussi la figure de l'<b>étranger</b>, à la fois proche et lointain, présent dans le groupe sans en faire pleinement partie, et la <b>mode</b>, qui combine imitation (se rattacher à un groupe) et distinction (s'écarter des autres) : dès qu'une mode est adoptée par tous, les élites l'abandonnent. Simmel influence fortement l'école de Chicago.",
 K("Simmel (1858-1918) : les formes de socialisation. Philosophie de l'argent (1900) : relations impersonnelles mais libération des dépendances personnelles. Les grandes villes (1903) : attitude blasée, réserve, liberté. L'étranger : proche et lointain. La mode : imitation et distinction. Influence sur l'école de Chicago.")),
 [W("Georg Simmel")],
 [Q("Que veut étudier Simmel en priorité ?",["Les formes de socialisation","Les statistiques du suicide","Les religions primitives","Les prix des marchandises"],0,"",W("Georg Simmel")),
  N("En quelle année paraît Philosophie de l'argent ?",1900,"",W("Philosophie de l'argent")),
  Q("Quel double effet Simmel attribue-t-il à l'argent ?",["Relations plus impersonnelles, mais libération des dépendances personnelles","Plus d'égalité et plus de religion","Plus de guerres et plus d'art","Aucun effet social"],0,"",W("Philosophie de l'argent")),
  Q("Quelle attitude le citadin adopte-t-il face à l'excès de stimulations ?",["Une attitude blasée","Une attitude violente","Une attitude religieuse","Une curiosité permanente"],0,"",W("Georg Simmel")),
  Q("Comment Simmel caractérise-t-il l'étranger ?",["À la fois proche et lointain","Toujours hostile","Totalement intégré","Toujours de passage"],0,"",W("Georg Simmel")),
  Q("Quelles deux tendances la mode combine-t-elle selon Simmel ?",["Imitation et distinction","Richesse et pauvreté","Tradition et religion","Hasard et nécessité"],0,"",W("Georg Simmel")),
  Q(R+"pourquoi, selon Simmel, les élites abandonnent-elles une mode devenue générale ?",["Elle ne leur permet plus de se distinguer","Elle devient trop chère","Elle est interdite","Elle est démodée à l'étranger"],0,"Une idée proche de La Distinction de Bourdieu, bien plus tard.",W("Georg Simmel")),
  Q("Quelle école américaine Simmel a-t-il fortement influencée ?",["L'école de Chicago","L'école de Francfort","L'école de Vienne","L'école des Annales"],0,"",W("École de Chicago (sociologie)")),
 ]),
]

aron = [
L("aro-1","Raymond Aron, le spectateur engagé", P(
 "<b>Raymond Aron</b> (1905-1983), camarade de <b>Sartre</b> à l'École normale supérieure, découvre en Allemagne dans les années 1930 la sociologie de <b>Weber</b>, qu'il fait connaître en France. Pendant la guerre, il rejoint la France libre à Londres et y dirige la rédaction de la revue <i>La France libre</i>.",
 "Après 1945, il est à contre-courant des intellectuels de son temps, souvent proches du communisme. Dans <b>L'Opium des intellectuels</b> (1955), il critique leur fascination pour le marxisme et l'URSS, en retournant la formule de Marx sur la religion « opium du peuple ». Libéral, il défend la démocratie et l'alliance atlantique. On prête alors à une partie de la gauche la formule : « Mieux vaut avoir tort avec Sartre que raison avec Aron. »",
 "Professeur à la Sorbonne puis au Collège de France, il publie <b>Les Étapes de la pensée sociologique</b> (1967), une présentation des grands sociologues de Montesquieu à Weber, et réfléchit aux relations internationales dans <b>Paix et guerre entre les nations</b> (1962). Éditorialiste au <i>Figaro</i> puis à <i>L'Express</i>, il se définit comme un « <b>spectateur engagé</b> », titre de ses entretiens de 1981.",
 K("Raymond Aron (1905-1983), camarade de Sartre à Normale sup, introduit Weber en France. France libre à Londres. L'Opium des intellectuels (1955) : critique de la fascination pour le marxisme. « Mieux vaut avoir tort avec Sartre que raison avec Aron. » Les Étapes de la pensée sociologique (1967), Paix et guerre entre les nations (1962). Éditorialiste (Le Figaro, L'Express), « spectateur engagé ».")),
 [W("Raymond Aron")],
 [Q("Avec quel philosophe Aron a-t-il été camarade à l'École normale supérieure ?",["Jean-Paul Sartre","Michel Foucault","Albert Camus","Claude Lévi-Strauss"],0,"",W("Raymond Aron")),
  Q("Quel sociologue Aron fait-il connaître en France ?",["Max Weber","Émile Durkheim","Pierre Bourdieu","Erving Goffman"],0,"",W("Raymond Aron")),
  Q("Que critique Aron dans L'Opium des intellectuels ?",["La fascination des intellectuels pour le marxisme","La religion catholique","Le capitalisme américain","Le général de Gaulle"],0,"",W("L'Opium des intellectuels")),
  N("En quelle année paraît L'Opium des intellectuels ?",1955,"",W("L'Opium des intellectuels")),
  Q(R+"à quelle formule de Marx le titre L'Opium des intellectuels fait-il écho ?",["La religion est « l'opium du peuple »","« Prolétaires de tous les pays, unissez-vous »","« Le capital est du travail mort »","« L'histoire se répète »"],0,"Aron suggère que le marxisme joue pour les intellectuels le rôle d'une religion.",W("L'Opium des intellectuels")),
  Q("Quelle formule résume l'isolement d'Aron face à la gauche intellectuelle ?",["« Mieux vaut avoir tort avec Sartre que raison avec Aron »","« L'enfer, c'est les autres »","« Il est interdit d'interdire »","« Tout est politique »"],0,"",W("Raymond Aron")),
  Q("Quel ouvrage d'Aron présente les grands sociologues de Montesquieu à Weber ?",["Les Étapes de la pensée sociologique","Le Spectateur engagé","Paix et guerre entre les nations","La Sociologie allemande"],0,"",W("Les Étapes de la pensée sociologique")),
  Q("Comment Aron se définit-il ?",["Un « spectateur engagé »","Un « intellectuel organique »","Un « homme révolté »","Un « savant neutre »"],0,"",W("Raymond Aron")),
  Q("Où Aron passe-t-il la guerre ?",["À Londres, dans la France libre","Dans un camp de prisonniers","À New York","À Vichy"],0,"",W("Raymond Aron")),
 ]),
]

levistrauss = [
L("lvs-1","Tristes Tropiques et la parenté", P(
 "<b>Claude Lévi-Strauss</b> (1908-2009), professeur de philosophie, part enseigner au <b>Brésil</b> dans les années 1930 et mène des expéditions chez plusieurs peuples amérindiens, dont les <b>Bororo</b>, les <b>Caduveo</b> et les <b>Nambikwara</b>. Il en tire <b>Tristes Tropiques</b> (1955), récit de voyage et réflexion philosophique, qui s'ouvre paradoxalement sur un rejet des voyages et des explorateurs. Le livre est un succès immense.",
 "Dans <b>Les Structures élémentaires de la parenté</b> (1949), il part d'une règle présente dans toutes les sociétés, la <b>prohibition de l'inceste</b>. Pour lui, elle n'est pas d'abord biologique : en obligeant les groupes à chercher des conjoints ailleurs, elle les force à <b>échanger</b> et à nouer des <b>alliances</b>. C'est le passage de la nature à la culture.",
 "Exilé aux États-Unis pendant la guerre, il y rencontre le linguiste <b>Roman Jakobson</b>, dont il adapte les méthodes : il fonde l'<b>anthropologie structurale</b>, qui cherche les structures cachées derrière la diversité des coutumes et des mythes.",
 K("Lévi-Strauss (1908-2009). Brésil dans les années 1930 : Bororo, Caduveo, Nambikwara. Tristes Tropiques (1955). Les Structures élémentaires de la parenté (1949) : la prohibition de l'inceste, règle universelle qui impose l'échange et l'alliance, passage de la nature à la culture. Rencontre de Jakobson à New York, anthropologie structurale.")),
 [W("Claude Lévi-Strauss"), W("Tristes Tropiques")],
 [Q("Dans quel pays Lévi-Strauss mène-t-il ses premières enquêtes ?",["Le Brésil","Le Mexique","L'Australie","Le Canada"],0,"",W("Claude Lévi-Strauss")),
  N("En quelle année paraît Tristes Tropiques ?",1955,"",W("Tristes Tropiques")),
  Q("Lequel de ces peuples Lévi-Strauss a-t-il étudié ?",["Les Nambikwara","Les Inuits","Les Maoris","Les Touareg"],0,"",W("Tristes Tropiques")),
  Q(R+"quel paradoxe ouvre Tristes Tropiques ?",["Un récit de voyage qui commence par rejeter les voyages et les explorateurs","Un livre d'anthropologie écrit en vers","Un roman sans personnage","Un récit sans aucun voyage"],0,"",W("Tristes Tropiques")),
  Q("Quelle règle universelle Lévi-Strauss place-t-il au cœur de la parenté ?",["La prohibition de l'inceste","Le mariage religieux","L'héritage par le fils aîné","La polygamie"],0,"",W("Les Structures élémentaires de la parenté")),
  Q(R+"selon Lévi-Strauss, quelle est la fonction principale de la prohibition de l'inceste ?",["Obliger les groupes à échanger et à nouer des alliances","Éviter les maladies héréditaires uniquement","Renforcer le pouvoir des prêtres","Limiter la population"],0,"Une explication sociale, non biologique.",W("Prohibition de l'inceste")),
  N("En quelle année paraissent Les Structures élémentaires de la parenté ?",1949,"",W("Les Structures élémentaires de la parenté")),
  Q("Quel linguiste Lévi-Strauss rencontre-t-il à New York ?",["Roman Jakobson","Ferdinand de Saussure","Noam Chomsky","Émile Benveniste"],0,"Saussure était mort en 1913.",W("Roman Jakobson")),
  Q("Quel courant Lévi-Strauss fonde-t-il ?",["L'anthropologie structurale","L'existentialisme","La phénoménologie","Le fonctionnalisme"],0,"",W("Anthropologie structurale")),
 ]),
L("lvs-2","La pensée sauvage, les mythes et Race et histoire", P(
 "Dans <b>La Pensée sauvage</b> (1962), Lévi-Strauss refuse l'idée d'une mentalité « primitive » inférieure. La pensée des sociétés sans écriture est aussi logique que la nôtre, mais elle procède autrement : il la compare au <b>bricolage</b>, qui compose avec les éléments disponibles, là où l'ingénieur conçoit ses outils pour un projet.",
 "Dans les quatre volumes des <b>Mythologiques</b> (1964-1971), dont le premier s'intitule <b>Le Cru et le Cuit</b>, il analyse plusieurs centaines de mythes amérindiens et montre qu'ils se répondent comme des variations d'une même structure, organisée en oppositions (cru et cuit, ciel et terre...).",
 "Dans <b>Race et histoire</b> (1952), écrit pour l'<b>UNESCO</b>, il combat le racisme et l'<b>ethnocentrisme</b> : aucune culture n'est supérieure, et le progrès naît de la <b>diversité</b> et de la collaboration entre cultures. Élu au Collège de France en 1959 et à l'Académie française en 1973, il meurt en 2009, à presque 101 ans.",
 K("La Pensée sauvage (1962) : pas de mentalité primitive, la pensée « bricoleuse » est aussi logique. Mythologiques (1964-1971), Le Cru et le Cuit : les mythes comme variations d'une structure d'oppositions. Race et histoire (1952, UNESCO) : contre l'ethnocentrisme, la diversité comme source du progrès. Collège de France (1959), Académie française (1973), mort en 2009.")),
 [W("La Pensée sauvage"), W("Race et histoire")],
 [N("En quelle année paraît La Pensée sauvage ?",1962,"",W("La Pensée sauvage")),
  Q("À quelle activité Lévi-Strauss compare-t-il la « pensée sauvage » ?",["Le bricolage","L'ingénierie","La cuisine","La chasse"],0,"",W("La Pensée sauvage")),
  Q(R+"que veut montrer Lévi-Strauss dans La Pensée sauvage ?",["La pensée des sociétés sans écriture est aussi logique que la nôtre","Les peuples primitifs ne raisonnent pas","La science occidentale est inutile","Les mythes sont des mensonges"],0,"",W("La Pensée sauvage")),
  Q("Quel est le titre du premier volume des Mythologiques ?",["Le Cru et le Cuit","Du miel aux cendres","L'Origine des manières de table","L'Homme nu"],0,"",W("Claude Lévi-Strauss")),
  Q("Pour quelle organisation Lévi-Strauss écrit-il Race et histoire ?",["L'UNESCO","L'ONU","L'OTAN","Le CNRS"],0,"",W("Race et histoire")),
  Q("Que combat Race et histoire ?",["Le racisme et l'ethnocentrisme","Le colonialisme uniquement","Le capitalisme","La religion"],0,"",W("Race et histoire")),
  Q("D'où vient le progrès selon Race et histoire ?",["De la diversité et de la collaboration entre cultures","D'une race supérieure","De l'isolement des peuples","De la guerre"],0,"",W("Race et histoire")),
  N("En quelle année Lévi-Strauss est-il élu à l'Académie française ?",1973,"",W("Claude Lévi-Strauss")),
  Q("À quel âge environ meurt Lévi-Strauss ?",["Presque 101 ans","70 ans","85 ans","60 ans"],0,"En 2009.",W("Claude Lévi-Strauss")),
 ]),
]

foucault = [
L("fou-1","Surveiller et punir (1975)", P(
 "<b>Michel Foucault</b> (1926-1984), né à Poitiers, philosophe et historien, élu au <b>Collège de France</b> en 1970, s'intéresse aux liens entre <b>savoir</b> et <b>pouvoir</b>. <b>Surveiller et punir</b> (1975) s'ouvre sur le récit du supplice de <b>Damiens</b>, écartelé en 1757 pour avoir tenté de tuer Louis XV, puis sur un règlement de prison des années 1830 : en moins d'un siècle, la punition passe du spectacle du corps supplicié à l'enfermement discret.",
 "Pour Foucault, ce changement n'est pas seulement un progrès humaniste : il marque l'avènement d'un nouveau pouvoir, le pouvoir <b>disciplinaire</b>. Prisons, casernes, écoles, usines et hôpitaux dressent les corps par la surveillance, l'emploi du temps et l'examen.",
 "Son modèle est le <b>panoptique</b> imaginé par le philosophe anglais <b>Jeremy Bentham</b> : une tour centrale d'où un surveillant peut voir toutes les cellules sans être vu. Les détenus, ne sachant jamais s'ils sont observés, finissent par se surveiller eux-mêmes. Foucault y voit le symbole d'une <b>société disciplinaire</b>.",
 K("Foucault (1926-1984), Collège de France (1970), savoir et pouvoir. Surveiller et punir (1975) : du supplice de Damiens (1757) à la prison. Pouvoir disciplinaire : prisons, casernes, écoles, usines, hôpitaux. Le panoptique de Bentham : voir sans être vu, les détenus se surveillent eux-mêmes. Société disciplinaire.")),
 [W("Surveiller et punir"), W("Panoptique")],
 [N("En quelle année paraît Surveiller et punir ?",1975,"",W("Surveiller et punir")),
  Q("Sur quel supplice s'ouvre Surveiller et punir ?",["Celui de Damiens, en 1757","Celui de Ravaillac, en 1610","L'exécution de Louis XVI","Le procès de Jeanne d'Arc"],0,"Damiens avait tenté de tuer Louis XV.",W("Robert-François Damiens")),
  Q("Quel nouveau type de pouvoir Foucault décrit-il ?",["Le pouvoir disciplinaire","Le pouvoir charismatique","Le pouvoir divin","Le pouvoir féodal"],0,"",W("Surveiller et punir")),
  Q("Qui a imaginé le panoptique ?",["Jeremy Bentham","John Locke","Thomas Hobbes","Adam Smith"],0,"",W("Panoptique")),
  Q("Quel est le principe du panoptique ?",["Un surveillant voit tout sans être vu","Chaque détenu a sa propre tour","Les gardiens sont invisibles et absents","Les cellules sont souterraines"],0,"",W("Panoptique")),
  Q(R+"pourquoi les détenus du panoptique finissent-ils par se surveiller eux-mêmes ?",["Ils ne savent jamais s'ils sont observés","Ils sont payés pour cela","Ils élisent un chef","Ils sont drogués"],0,"Le pouvoir s'intériorise.",W("Panoptique")),
  Q("Laquelle de ces institutions n'est PAS citée par Foucault comme disciplinaire ?",["Le marché aux puces","L'école","La caserne","L'usine"],0,"",W("Surveiller et punir")),
  Q(R+"Foucault voit-il la prison comme un simple progrès humaniste ?",["Non, il y voit l'avènement d'un nouveau pouvoir sur les corps","Oui, sans réserve","Oui, il la propose comme modèle","Il n'en parle pas"],0,"",W("Surveiller et punir")),
  Q("Dans quelle institution Foucault est-il élu en 1970 ?",["Le Collège de France","L'Académie française","L'Assemblée nationale","La Sorbonne"],0,"",W("Michel Foucault")),
 ]),
L("fou-2","Folie, savoirs et biopouvoir", P(
 "Dans <b>Histoire de la folie à l'âge classique</b> (1961), Foucault raconte comment l'Occident a séparé raison et déraison. Au XVIIᵉ siècle, avec la création de l'<b>Hôpital général</b> à Paris en 1656, commence ce qu'il appelle le « <b>grand renfermement</b> » : fous, mendiants, vagabonds et libertins sont enfermés ensemble. La folie devient ensuite une maladie mentale, objet de la psychiatrie.",
 "<b>Les Mots et les Choses</b> (1966), succès inattendu, étudie les grandes configurations du savoir (les « <b>épistémès</b> ») et s'achève sur l'image célèbre d'un visage dessiné dans le sable au bord de la mer, que la vague efface. Foucault annonce la « mort de l'homme », c'est-à-dire la fin d'une certaine figure du savoir.",
 "Dans <b>La Volonté de savoir</b> (1976), premier tome de l'<b>Histoire de la sexualité</b>, il conteste l'idée d'une simple répression du sexe et montre qu'on n'a jamais tant parlé de sexualité. Il y définit le <b>biopouvoir</b> : un pouvoir qui gère la vie des populations (natalité, santé, hygiène). Engagé, il fonde en 1971 le Groupe d'information sur les prisons. Il meurt du sida en 1984.",
 K("Histoire de la folie à l'âge classique (1961) : l'Hôpital général (1656), le grand renfermement. Les Mots et les Choses (1966) : épistémès, « mort de l'homme ». La Volonté de savoir (1976), Histoire de la sexualité : pas de simple répression ; biopouvoir. Groupe d'information sur les prisons (1971). Mort en 1984.")),
 [W("Histoire de la folie à l'âge classique"), W("Michel Foucault")],
 [N("En quelle année paraît Histoire de la folie à l'âge classique ?",1961,"",W("Histoire de la folie à l'âge classique")),
  Q("Comment Foucault appelle-t-il l'enfermement massif des fous, mendiants et vagabonds au XVIIᵉ siècle ?",["Le grand renfermement","La grande peur","La grande transformation","Le grand partage"],0,"",W("Histoire de la folie à l'âge classique")),
  N("En quelle année est créé l'Hôpital général de Paris ?",1656,"",W("Hôpital général de Paris")),
  Q("Quel livre de 1966 annonce la « mort de l'homme » ?",["Les Mots et les Choses","Surveiller et punir","L'Archéologie du savoir","Naissance de la clinique"],0,"",W("Les Mots et les Choses")),
  Q("Comment Foucault appelle-t-il les grandes configurations du savoir d'une époque ?",["Les épistémès","Les paradigmes","Les idéaux-types","Les champs"],0,"Les « paradigmes » sont de Thomas Kuhn.",W("Épistémè")),
  Q("Que désigne le biopouvoir ?",["Un pouvoir qui gère la vie des populations","Un pouvoir fondé sur la biologie des chefs","Le pouvoir des médecins seuls","Une énergie renouvelable"],0,"Natalité, santé, hygiène.",W("Biopouvoir")),
  Q(R+"quelle idée reçue La Volonté de savoir conteste-t-elle ?",["Que la sexualité aurait été simplement réprimée","Que la sexualité existe","Que la médecine soigne","Que l'Église a existé"],0,"Foucault montre au contraire une multiplication des discours.",W("Histoire de la sexualité")),
  Q("Quel groupe Foucault fonde-t-il en 1971 ?",["Le Groupe d'information sur les prisons","Le Mouvement de libération des femmes","Médecins sans frontières","SOS Racisme"],0,"",W("Groupe d'information sur les prisons")),
  N("En quelle année meurt Michel Foucault ?",1984,"",W("Michel Foucault")),
 ]),
]

SOCIO2_IMG = {
 "mxs-1":[IMG("Karl Marx 001.jpg","Karl Marx photographié par John Mayall, vers 1875.")],
 "sim-1":[IMG("Georg Simmel.jpg","Georg Simmel vers 1901, par Julius Cornelius Schaarwächter.")],
 "fou-1":[IMG("Reveley Plan of Houses of Inspection c. 1791.png","Plan du panoptique de Jeremy Bentham, dessiné par Willey Reveley, vers 1791.")],
}
