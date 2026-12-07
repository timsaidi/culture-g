# Musique (lot 7c) : chanson française — Piaf, Brel, Brassens, Gainsbourg
# Règle : aucune parole citée, seulement des titres.
from gen_helpers import W, Q, N, T, O, P, K, L, IMG

sPiaf=W("Édith Piaf")
piaf = [
L("piaf-1","La Môme Piaf", P(
 "<b>Édith Giovanna Gassion</b> naît à Paris le <b>19 décembre 1915</b>. Selon la légende, elle serait née sur le trottoir de la rue de Belleville ; en réalité, elle est née à l'hôpital Tenon. Enfant, elle suit son père, contorsionniste, dans les cirques et les rues, puis chante elle-même sur les trottoirs.",
 "En <b>1935</b>, <b>Louis Leplée</b>, patron d'un cabaret des Champs-Élysées, la remarque et la baptise <b>« la Môme Piaf »</b> : un <b>piaf</b>, en argot, c'est un <b>moineau</b>, comme cette petite femme d'environ <b>1,47 m</b> à la voix immense. Elle apprend le métier avec le parolier Raymond Asso, puis devient « Édith Piaf ».",
 "Pendant la guerre, elle chante dans les cabarets parisiens. En <b>1945</b>, elle écrit elle-même les paroles de <b>La Vie en rose</b>, qui fait le tour du monde. Elle lance aussi de jeunes artistes, comme <b>Yves Montand</b> et <b>Charles Aznavour</b>.",
 K("Édith Gassion, née à Paris en 1915 (légende du trottoir de Belleville). Chante dans la rue. Louis Leplée la baptise « la Môme Piaf » en 1935 (piaf = moineau). Environ 1,47 m. La Vie en rose (1945), dont elle écrit les paroles. Lance Montand et Aznavour.")),
 [sPiaf],
 [Q("Quel est le vrai nom d'Édith Piaf ?",["Édith Gassion","Édith Leplée","Édith Asso","Édith Montand"],0,"Édith Giovanna Gassion.",sPiaf),
  N("En quelle année naît Édith Piaf ?",1915,"Le 19 décembre.",sPiaf),
  Q("Que signifie « piaf » en argot ?",["Un moineau","Une chanteuse","Une enfant","Une étoile"],0,"",sPiaf),
  Q("Qui baptise Édith « la Môme Piaf » ?",["Louis Leplée","Raymond Asso","Charles Aznavour","Marcel Cerdan"],0,"Un patron de cabaret, en 1935.",sPiaf),
  Q("Où, selon la légende, serait née Piaf ?",["Sur un trottoir de la rue de Belleville","Dans un cirque","Sur une péniche","Dans le métro"],0,"En réalité, à l'hôpital Tenon.",sPiaf),
  Q("Quelle chanson de 1945 Piaf a-t-elle écrite elle-même ?",["La Vie en rose","Non, je ne regrette rien","Milord","Padam, padam"],0,"La musique est de Louiguy.",W("La Vie en rose")),
  Q("Quels chanteurs Piaf a-t-elle aidés à débuter ?",["Yves Montand et Charles Aznavour","Johnny Hallyday et Eddy Mitchell","Brel et Brassens","Gainsbourg et Birkin"],0,"",sPiaf),
  Q("Environ quelle était la taille d'Édith Piaf ?",["1,47 m","1,70 m","1,30 m","1,85 m"],0,"D'où l'image du moineau.",sPiaf),
  Q("Quel était le métier du père de Piaf ?",["Contorsionniste","Boulanger","Militaire","Chanteur d'opéra"],0,"Il se produisait dans les cirques et les rues.",sPiaf),
 ]),
L("piaf-2","Cerdan, l'Olympia et la légende", P(
 "Piaf vit une passion avec le boxeur <b>Marcel Cerdan</b>, champion du monde des poids moyens. Il meurt le <b>28 octobre 1949</b> dans un accident d'avion aux <b>Açores</b>, alors qu'il venait la rejoindre à New York. Son <b>Hymne à l'amour</b> reste associé à cet amour.",
 "Dans les années 1950, malgré la maladie, des accidents de voiture et la morphine, elle enchaîne les succès, comme <b>Milord</b> (1959), écrit par Georges Moustaki. Fin 1960, elle crée <b>Non, je ne regrette rien</b> à l'<b>Olympia</b> : ses concerts remplissent la salle de Bruno Coquatrix, alors menacée de faillite.",
 "Usée, elle meurt le <b>10 octobre 1963</b>, à <b>47 ans</b>. Sa mort est annoncée le lendemain, le jour même où meurt son ami <b>Jean Cocteau</b>. Des dizaines de milliers de personnes suivent son cortège jusqu'au <b>Père-Lachaise</b>. En 2008, <b>Marion Cotillard</b> remporte l'Oscar de la meilleure actrice pour le film <b>La Môme</b>, où elle l'incarne.",
 K("Marcel Cerdan, boxeur, mort en avion aux Açores (1949) ; Hymne à l'amour. Milord (1959, Moustaki). Non, je ne regrette rien (fin 1960), à l'Olympia, qui sort de la crise. Meurt en 1963 à 47 ans ; même jour d'annonce que la mort de Cocteau. Père-Lachaise. La Môme : Oscar pour Marion Cotillard.")),
 [sPiaf],
 [Q("Quel sportif fut le grand amour de Piaf ?",["Le boxeur Marcel Cerdan","Le cycliste Louison Bobet","Le footballeur Raymond Kopa","Le skieur Jean-Claude Killy"],0,"",W("Marcel Cerdan")),
  Q("Comment meurt Marcel Cerdan ?",["Dans un accident d'avion","Sur un ring","Dans un accident de voiture","À la guerre"],0,"Aux Açores, en 1949.",W("Marcel Cerdan")),
  Q("Quelle chanson reste associée à l'amour de Piaf pour Cerdan ?",["Hymne à l'amour","Milord","La Foule","L'Accordéoniste"],0,"",W("Hymne à l'amour")),
  Q("Qui a écrit Milord ?",["Georges Moustaki","Charles Aznavour","Jacques Brel","Serge Gainsbourg"],0,"En 1959.",W("Milord")),
  Q("Dans quelle salle Piaf crée-t-elle Non, je ne regrette rien ?",["L'Olympia","Bobino","Le Moulin-Rouge","L'Opéra Garnier"],0,"Fin 1960.",W("Non, je ne regrette rien")),
  Q("Quelle situation de l'Olympia les concerts de Piaf aident-ils à surmonter ?",["Une menace de faillite","Un incendie","Une grève","Une fermeture administrative"],0,"La salle de Bruno Coquatrix.",W("Non, je ne regrette rien")),
  N("À quel âge meurt Édith Piaf ?",47,"Le 10 octobre 1963.",sPiaf),
  Q("Quel ami de Piaf meurt le jour où sa propre mort est annoncée ?",["Jean Cocteau","Charles Trenet","Yves Montand","Maurice Chevalier"],0,"Le 11 octobre 1963.",W("Jean Cocteau")),
  Q("Quelle actrice obtient l'Oscar pour son rôle de Piaf dans La Môme ?",["Marion Cotillard","Juliette Binoche","Audrey Tautou","Isabelle Adjani"],0,"En 2008.",W("La Môme")),
 ]),
]

sBrel=W("Jacques Brel")
brel = [
L("brel-1","Le Grand Jacques", P(
 "<b>Jacques Brel</b> naît le 8 avril <b>1929</b> à Schaerbeek, près de <b>Bruxelles</b> : il est <b>belge</b>. Il travaille d'abord dans la cartonnerie familiale, puis part tenter sa chance à <b>Paris</b> en <b>1953</b>. Ses débuts sont difficiles. Son premier succès est <b>Quand on n'a que l'amour</b> (1956).",
 "Sur scène, Brel est d'une intensité rare : il chante avec tout son corps, transpire, gesticule, joue ses chansons comme un acteur. Il écrit sur l'amour, la mort, la bêtise, le pays natal. <b>Ne me quitte pas</b> (1959) est l'une des chansons françaises les plus reprises au monde. <b>Le Plat Pays</b> (1962) célèbre la Flandre, et <b>Amsterdam</b> (1964), enregistrée en public à l'Olympia, raconte les marins d'un port.",
 "On le surnomme le <b>« Grand Jacques »</b>, d'après l'une de ses chansons. Il se moque aussi volontiers de la bourgeoisie, comme dans <b>Les Bourgeois</b> (1962).",
 K("Belge, né en 1929 près de Bruxelles. Paris en 1953. Premier succès : Quand on n'a que l'amour (1956). Intensité scénique. Ne me quitte pas (1959), Le Plat Pays (1962), Amsterdam (1964, en public). Le « Grand Jacques ».")),
 [sBrel],
 [Q("De quelle nationalité est Jacques Brel ?",["Belge","Française","Suisse","Canadienne"],0,"Né près de Bruxelles.",sBrel),
  N("En quelle année naît Jacques Brel ?",1929,"",sBrel),
  N("En quelle année Brel part-il tenter sa chance à Paris ?",1953,"",sBrel),
  Q("Quel est le premier succès de Brel ?",["Quand on n'a que l'amour","Ne me quitte pas","Amsterdam","Les Marquises"],0,"En 1956.",sBrel),
  Q("Quelle chanson de Brel, de 1959, est l'une des plus reprises au monde ?",["Ne me quitte pas","La Vie en rose","Les Copains d'abord","La Javanaise"],0,"",W("Ne me quitte pas")),
  Q("Quelle région Le Plat Pays célèbre-t-il ?",["La Flandre","La Wallonie","La Bretagne","La Provence"],0,"",W("Le Plat Pays")),
  Q("Quelle chanson de Brel parle des marins d'un port et a été enregistrée en public ?",["Amsterdam","Vesoul","Le Plat Pays","Jef"],0,"À l'Olympia, en 1964.",W("Amsterdam (chanson)")),
  Q("Quel surnom porte Brel ?",["Le Grand Jacques","Le Petit Prince","Le Poète","Le Belge"],0,"Tiré d'une de ses chansons.",sBrel),
  Q("Qu'est-ce qui frappe dans les concerts de Brel ?",["Son intensité : il chante avec tout son corps","Il chante assis sans bouger","Il chante dos au public","Il ne parle jamais"],0,"",sBrel),
 ]),
L("brel-2","Les adieux et les Marquises", P(
 "Au sommet de sa gloire, Brel fait ses <b>adieux à la scène</b> en <b>1966-1967</b>, avec une série de concerts à l'<b>Olympia</b>. Il ne veut pas se répéter. Il se tourne vers le cinéma, comme acteur et réalisateur, et adapte en français la comédie musicale <b>L'Homme de la Mancha</b> (1968), où il joue Don Quichotte.",
 "Passionné d'aviation et de voile, il part en 1974 faire le tour du monde en bateau. Atteint d'un <b>cancer du poumon</b>, il s'installe en <b>1975</b> aux îles <b>Marquises</b>, en Polynésie française, à <b>Hiva Oa</b>. Avec son avion, il rend service aux habitants des îles isolées en transportant courrier et malades.",
 "En <b>1977</b>, il revient secrètement à Paris enregistrer un dernier album, <b>Les Marquises</b>, qui est un énorme succès. Il meurt le <b>9 octobre 1978</b>, à 49 ans, à Bobigny. Il est enterré à Hiva Oa, non loin du peintre <b>Paul Gauguin</b>.",
 K("Adieux à la scène à l'Olympia (1966-1967). Cinéma. L'Homme de la Mancha (1968), il joue Don Quichotte. Cancer. Installé aux Marquises (Hiva Oa) en 1975, pilote d'avion. Dernier album Les Marquises (1977). Meurt en 1978, enterré près de Gauguin.")),
 [sBrel],
 [Q("Dans quelle salle Brel fait-il ses adieux à la scène ?",["L'Olympia","Bobino","Le Zénith","Le Palais des sports"],0,"En 1966-1967.",sBrel),
  Q("Quel rôle Brel joue-t-il dans L'Homme de la Mancha ?",["Don Quichotte","Sancho Panza","Cyrano","D'Artagnan"],0,"En 1968.",W("L'Homme de la Mancha (comédie musicale)")),
  Q("Dans quel archipel Brel s'installe-t-il en 1975 ?",["Les Marquises","Les Antilles","Les Baléares","Les Açores"],0,"En Polynésie française.",sBrel),
  Q("Sur quelle île des Marquises vit Brel ?",["Hiva Oa","Tahiti","Bora-Bora","Nuku Hiva"],0,"",sBrel),
  Q("Comment Brel aide-t-il les habitants des îles ?",["En transportant courrier et malades avec son avion","En ouvrant une école de musique","En construisant un hôpital","En devenant maire"],0,"",sBrel),
  Q("Quel est le dernier album de Brel ?",["Les Marquises","Amsterdam","Ne me quitte pas","Les Bourgeois"],0,"En 1977.",W("Jacques Brel")),
  N("En quelle année meurt Jacques Brel ?",1978,"Le 9 octobre.",sBrel),
  Q("Près de quel peintre Brel est-il enterré ?",["Paul Gauguin","Paul Cézanne","Vincent van Gogh","Henri Matisse"],0,"À Hiva Oa.",sBrel),
  Q("Raisonnement : Brel arrête la scène en 1967 mais sort un album en 1977. Qu'avait-il donc abandonné ?",["Les concerts, pas l'enregistrement","La chanson entièrement","L'écriture","Le français"],0,"Il refusait de se répéter sur scène.",sBrel),
 ]),
]

sBra=W("Georges Brassens")
brassens = [
L("bra-1","Brassens, de Sète à l'impasse Florimont", P(
 "<b>Georges Brassens</b> naît le 22 octobre <b>1921</b> à <b>Sète</b>, dans l'Hérault. Mauvais élève, il découvre la poésie grâce à un professeur de français. Monté à Paris, il dévore les poètes à la bibliothèque.",
 "En <b>1943</b>, il est envoyé en Allemagne au titre du <b>Service du travail obligatoire</b> (STO). Lors d'une permission en 1944, il ne repart pas et se cache chez <b>Jeanne Planche</b>, dans l'<b>impasse Florimont</b>, à Paris. Il y vivra plus de vingt ans, dans une maison sans confort, entouré de chats.",
 "En <b>1952</b>, la chanteuse <b>Patachou</b> l'encourage à monter sur scène dans son cabaret de Montmartre. Timide, la moustache et la <b>pipe</b> sous le nez, il chante seul avec sa <b>guitare</b>, accompagné par son contrebassiste Pierre Nicolas. Ses premières chansons choquent : <b>La Mauvaise Réputation</b>, qui se moque des bien-pensants, et <b>Le Gorille</b>, longtemps interdite à la radio.",
 K("Né à Sète en 1921. STO en 1943 ; déserte en 1944 et se cache chez Jeanne Planche, impasse Florimont (Paris). Lancé par Patachou en 1952. Guitare, contrebasse, pipe et moustache. La Mauvaise Réputation, Le Gorille (interdit à la radio).")),
 [sBra],
 [Q("Dans quelle ville naît Georges Brassens ?",["Sète","Marseille","Montpellier","Toulouse"],0,"En 1921.",sBra),
  N("En quelle année naît Georges Brassens ?",1921,"",sBra),
  Q("Qu'est-ce que le STO, auquel Brassens est soumis en 1943 ?",["Le Service du travail obligatoire en Allemagne","Le Syndicat des travailleurs ouvriers","Un service militaire en Afrique","Une école de musique"],0,"",W("Service du travail obligatoire (France)")),
  Q("Chez qui Brassens se cache-t-il en 1944 ?",["Jeanne Planche","Patachou","Édith Piaf","Juliette Gréco"],0,"Impasse Florimont, à Paris.",sBra),
  Q("Quelle chanteuse lance Brassens dans son cabaret en 1952 ?",["Patachou","Édith Piaf","Barbara","Dalida"],0,"À Montmartre.",W("Patachou")),
  Q("Avec quels instruments Brassens chante-t-il sur scène ?",["Sa guitare et une contrebasse","Un piano et une batterie","Un accordéon","Un orchestre symphonique"],0,"Son contrebassiste : Pierre Nicolas.",sBra),
  Q("Quelle chanson de Brassens est longtemps interdite à la radio ?",["Le Gorille","Les Copains d'abord","Chanson pour l'Auvergnat","Le Parapluie"],0,"",W("Le Gorille (chanson)")),
  Q("De qui se moque La Mauvaise Réputation ?",["Des bien-pensants","Des musiciens","Des Parisiens","Des Sétois"],0,"",sBra),
  Q("Quel objet est indissociable de Brassens ?",["La pipe","Le chapeau melon","Les lunettes noires","Le gant blanc"],0,"",sBra),
 ]),
L("bra-2","Le poète de la chanson", P(
 "Brassens est considéré comme un véritable <b>poète</b>. Il soigne la langue, les rimes, la métrique. Il met aussi en musique de grands poètes : <b>François Villon</b> (<b>La Ballade des dames du temps jadis</b>), <b>Victor Hugo</b>, <b>Paul Fort</b> ou <b>Louis Aragon</b> (<b>Il n'y a pas d'amour heureux</b>). En <b>1967</b>, l'Académie française lui décerne son <b>grand prix de poésie</b>.",
 "Ses chansons célèbrent l'amitié (<b>Les Copains d'abord</b>, 1964, écrite pour le film d'Yves Robert <i>Les Copains</i>), la tendresse envers les humbles (<b>Chanson pour l'Auvergnat</b>) et l'esprit libre. Anarchiste dans l'âme, il se méfie de toutes les autorités. Dans <b>Supplique pour être enterré à la plage de Sète</b>, il demande avec humour à reposer près de la mer.",
 "Il meurt le <b>29 octobre 1981</b>, à 60 ans. Il est enterré à <b>Sète</b>, au cimetière du Py. Un musée, l'Espace Georges-Brassens, lui est consacré dans sa ville natale.",
 K("Poète : met en musique Villon, Hugo, Paul Fort, Aragon. Grand prix de poésie de l'Académie française (1967). Les Copains d'abord (1964), Chanson pour l'Auvergnat, Supplique pour être enterré à la plage de Sète. Esprit anarchiste. Meurt en 1981, enterré à Sète.")),
 [sBra],
 [Q("Quel poète médiéval Brassens met-il en musique ?",["François Villon","Ronsard","Rutebeuf","Charles d'Orléans"],0,"La Ballade des dames du temps jadis.",sBra),
  Q("Quel poète du XXᵉ siècle a écrit Il n'y a pas d'amour heureux, chanté par Brassens ?",["Louis Aragon","Paul Éluard","Jacques Prévert","Guillaume Apollinaire"],0,"",W("Il n'y a pas d'amour heureux")),
  Q("Quelle distinction l'Académie française décerne-t-elle à Brassens en 1967 ?",["Le grand prix de poésie","Un fauteuil d'académicien","Le prix Goncourt","Le prix Nobel"],0,"",sBra),
  Q("Pour quel film Brassens écrit-il Les Copains d'abord ?",["Les Copains, d'Yves Robert","La Grande Vadrouille","Les Tontons flingueurs","La Guerre des boutons"],0,"En 1964.",W("Les Copains d'abord")),
  Q("Quel thème célèbre Les Copains d'abord ?",["L'amitié","La guerre","La mer","La religion"],0,"",W("Les Copains d'abord")),
  Q("Quelle est la sensibilité politique de Brassens ?",["Anarchiste","Monarchiste","Gaulliste","Communiste orthodoxe"],0,"Il se méfie de toutes les autorités.",sBra),
  Q("Où Brassens demande-t-il avec humour à être enterré ?",["Sur la plage de Sète","Au Panthéon","À Montmartre","En mer"],0,"Dans sa Supplique.",sBra),
  N("En quelle année meurt Georges Brassens ?",1981,"Le 29 octobre.",sBra),
  Q("Raisonnement : l'Académie française décerne à un chanteur son grand prix de poésie. Que reconnaît-elle ainsi ?",["Que la chanson peut être de la poésie à part entière","Que Brassens a écrit des romans","Que la musique est supérieure à la poésie","Que Brassens était académicien"],0,"Une reconnaissance rare pour un auteur de chansons.",sBra),
 ]),
]

sGain=W("Serge Gainsbourg")
gainsbourg = [
L("gain-1","De Lucien Ginsburg à Gainsbourg", P(
 "<b>Serge Gainsbourg</b>, de son vrai nom <b>Lucien Ginsburg</b>, naît à Paris le 2 avril <b>1928</b> dans une famille <b>juive</b> venue de Russie. Sous l'Occupation, enfant, il doit porter l'<b>étoile jaune</b> et échappe aux rafles en se cachant.",
 "Il rêve d'abord d'être <b>peintre</b>, puis gagne sa vie comme pianiste de bar. En <b>1958</b>, son premier succès, <b>Le Poinçonneur des Lilas</b>, raconte la vie monotone d'un employé du métro qui perce les tickets. Il écrit pour Juliette Gréco, puis pour les jeunes chanteuses yé-yé.",
 "En <b>1965</b>, <b>Poupée de cire, poupée de son</b>, chantée par <b>France Gall</b>, remporte le <b>concours Eurovision</b>, sous les couleurs du <b>Luxembourg</b>. Il écrit aussi pour <b>Brigitte Bardot</b>, avec qui il vit une liaison en 1967 et enregistre <b>Bonnie and Clyde</b> et <b>Initials B.B.</b>",
 K("Lucien Ginsburg, né à Paris en 1928, famille juive russe ; étoile jaune sous l'Occupation. D'abord peintre, puis pianiste de bar. Le Poinçonneur des Lilas (1958). Poupée de cire, poupée de son : Eurovision 1965 avec France Gall, pour le Luxembourg. Bardot : Bonnie and Clyde, Initials B.B.")),
 [sGain],
 [Q("Quel est le vrai nom de Serge Gainsbourg ?",["Lucien Ginsburg","Jean-Philippe Smet","Claude Moine","Georges Brassens"],0,"",sGain),
  N("En quelle année naît Serge Gainsbourg ?",1928,"",sGain),
  Q("Quel art Gainsbourg pratique-t-il avant la chanson ?",["La peinture","La danse","La sculpture","Le cinéma"],0,"Il détruira plus tard une grande partie de ses toiles.",sGain),
  Q("Quel est le premier succès de Gainsbourg ?",["Le Poinçonneur des Lilas","La Javanaise","Je t'aime… moi non plus","Initials B.B."],0,"En 1958.",W("Le Poinçonneur des Lilas")),
  Q("Quel est le métier du personnage du Poinçonneur des Lilas ?",["Il perce les tickets dans le métro","Il conduit un bus","Il vend des journaux","Il est facteur"],0,"",W("Le Poinçonneur des Lilas")),
  Q("Quelle chanteuse remporte l'Eurovision 1965 avec une chanson de Gainsbourg ?",["France Gall","Sylvie Vartan","Françoise Hardy","Jane Birkin"],0,"Poupée de cire, poupée de son.",W("Poupée de cire, poupée de son")),
  Q("Pour quel pays France Gall concourt-elle à l'Eurovision 1965 ?",["Le Luxembourg","La France","La Belgique","Monaco"],0,"",W("Poupée de cire, poupée de son")),
  Q("Avec quelle star Gainsbourg enregistre-t-il Bonnie and Clyde ?",["Brigitte Bardot","Jane Birkin","Catherine Deneuve","Dalida"],0,"En 1967.",sGain),
  Q("Que doit porter le jeune Lucien Ginsburg sous l'Occupation ?",["L'étoile jaune","Un uniforme scout","Un brassard de la Résistance","Rien de particulier"],0,"Imposée aux Juifs en zone occupée en 1942.",sGain),
 ]),
L("gain-2","Birkin, Melody Nelson et Gainsbarre", P(
 "En <b>1968</b>, sur un tournage, Gainsbourg rencontre l'actrice anglaise <b>Jane Birkin</b>, qui devient sa compagne. En <b>1969</b>, leur duo <b>Je t'aime… moi non plus</b>, aux soupirs explicites, fait scandale : il est condamné par le journal du Vatican et interdit sur les ondes de plusieurs pays, mais se classe numéro un au Royaume-Uni. Leur fille, <b>Charlotte Gainsbourg</b>, naît en 1971.",
 "La même année, <b>Histoire de Melody Nelson</b>, un album-concept aux arrangements de cordes raffinés, devient une référence, surtout à l'étranger. En <b>1979</b>, <b>Aux armes et cætera</b>, une version <b>reggae</b> de <b>La Marseillaise</b> enregistrée en <b>Jamaïque</b>, provoque la colère d'anciens parachutistes ; ce sera pourtant un disque d'or.",
 "Dans les années 1980, il s'invente un double provocateur, <b>Gainsbarre</b>. En <b>1984</b>, à la télévision, il brûle un <b>billet de 500 francs</b> pour protester contre les impôts. Il meurt le <b>2 mars 1991</b> dans sa maison de la <b>rue de Verneuil</b>, à Paris. Le mur couvert de graffitis devient un lieu de pèlerinage ; la maison est ouverte au public depuis 2023.",
 K("Jane Birkin (1968). Je t'aime… moi non plus (1969) : scandale, condamné par le Vatican, numéro un au Royaume-Uni. Charlotte (1971). Histoire de Melody Nelson (1971). Aux armes et cætera (1979), Marseillaise reggae en Jamaïque. Gainsbarre. Billet de 500 francs brûlé (1984). Meurt en 1991 rue de Verneuil (maison ouverte en 2023).")),
 [sGain],
 [Q("Quelle actrice anglaise devient la compagne de Gainsbourg en 1968 ?",["Jane Birkin","Charlotte Rampling","Julie Christie","Brigitte Bardot"],0,"",W("Jane Birkin")),
  Q("Quel duo de 1969 fait scandale ?",["Je t'aime… moi non plus","La Javanaise","Bonnie and Clyde","Le Poinçonneur des Lilas"],0,"Condamné par le journal du Vatican.",W("Je t'aime… moi non plus")),
  Q("Quel est le nom de la fille de Gainsbourg et Birkin, actrice et chanteuse ?",["Charlotte","Lou","Kate","Jane"],0,"Née en 1971.",W("Charlotte Gainsbourg")),
  Q("Quel album-concept de 1971 est devenu une référence ?",["Histoire de Melody Nelson","Aux armes et cætera","Love on the Beat","L'Homme à tête de chou"],0,"",W("Histoire de Melody Nelson")),
  Q("Quel hymne Gainsbourg reprend-il en reggae ?",["La Marseillaise","Le Chant des partisans","L'Internationale","La Brabançonne"],0,"Aux armes et cætera, 1979.",W("Aux armes et cætera (album)")),
  Q("Dans quel pays est enregistré Aux armes et cætera ?",["La Jamaïque","Les États-Unis","Le Royaume-Uni","Cuba"],0,"Avec des musiciens de reggae jamaïcains.",W("Aux armes et cætera (album)")),
  Q("Comment s'appelle le double provocateur de Gainsbourg ?",["Gainsbarre","Gainsbeau","Serge le Fou","Lulu"],0,"",sGain),
  Q("Que brûle Gainsbourg à la télévision en 1984 ?",["Un billet de 500 francs","Le drapeau français","Ses partitions","Une guitare"],0,"Pour protester contre les impôts.",sGain),
  Q("Dans quelle rue parisienne se trouve la maison de Gainsbourg ?",["La rue de Verneuil","La rue de Rivoli","La rue Mouffetard","La rue de la Paix"],0,"Ouverte au public depuis 2023.",sGain),
  N("En quelle année meurt Serge Gainsbourg ?",1991,"Le 2 mars.",sGain),
 ]),
]

MUS4_IMG = {
 "piaf-2":[IMG("Edith Piaf zingt in ons land, Bestanddeelnr 914-6441.jpg","Édith Piaf en concert aux Pays-Bas, décembre 1962, un an avant sa mort.","CC0, Nationaal Archief")],
 "brel-1":[IMG("Jacques Brel (1962).jpg","Jacques Brel en 1962.","CC BY-SA 3.0, Jack de Nijs (Anefo)")],
 "gain-2":[IMG("Serge Gainsbourg par Claude Truong-Ngoc 1981 Upright.jpg","Serge Gainsbourg en 1981.","CC BY-SA 3.0, Claude Truong-Ngoc")],
}
