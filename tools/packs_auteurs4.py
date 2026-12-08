# Littérature par auteur (lot 11) : Montaigne, Rousseau, Stendhal, Rimbaud, et Hugo poète (leçon ajoutée au thème Hugo).
from gen_helpers import W, Q, N, T, O, P, K, L, IMG

R = "Raisonnement : "

# ===================== HUGO POÈTE (5ᵉ leçon du thème Hugo) =====================
hugo_poete = [
L("hug-5","Hugo poète : des Orientales à La Légende des siècles", P(
 "Avant d'être romancier, Hugo est un poète précoce et prolifique. <b>Les Orientales</b> (1829) font rêver d'un Orient coloré, en pleine mode du philhellénisme. Pendant l'exil, <b>Les Châtiments</b> (1853) attaquent Napoléon III. Dans « <b>L'Expiation</b> », Hugo raconte la retraite de Russie et Waterloo (« morne plaine »), pour montrer que le coup d'État de 1851 est le vrai châtiment de Napoléon Iᵉʳ.",
 "Dans <b>Les Contemplations</b> (1856), à côté du deuil de Léopoldine, il dénonce le travail des enfants dans « <b>Melancholia</b> ». Son grand projet épique, <b>La Légende des siècles</b> (1859-1883), veut raconter l'histoire de l'humanité en poèmes, de la Bible au XIXᵉ siècle. On y lit « <b>La Conscience</b> », où Caïn fuit en vain l'œil de Dieu qui le suit jusque dans la tombe, et « <b>Booz endormi</b> », inspiré du livre de Ruth.",
 "À la fin de sa vie, il publie <b>L'Art d'être grand-père</b> (1877), consacré à ses petits-enfants Georges et Jeanne. Hugo a écrit plus de 150 000 vers, et son œuvre poétique couvre presque tout le siècle.",
 K("Les Orientales (1829). Les Châtiments (1853) : « L'Expiation », Waterloo « morne plaine ». Les Contemplations (1856) : « Melancholia » contre le travail des enfants. La Légende des siècles (1859-1883) : l'histoire de l'humanité ; « La Conscience » (Caïn), « Booz endormi ». L'Art d'être grand-père (1877).")),
 [W("La Légende des siècles"), W("Les Châtiments")],
 [N("En quelle année paraissent Les Orientales ?",1829,"",W("Les Orientales")),
  Q("Quel recueil de 1853 attaque Napoléon III ?",["Les Châtiments","Les Contemplations","Les Orientales","Les Feuilles d'automne"],0,"",W("Les Châtiments")),
  Q("Quelle bataille Hugo décrit-il comme une « morne plaine » dans « L'Expiation » ?",["Waterloo","Austerlitz","Iéna","Sedan"],0,"",W("L'Expiation (poème)")),
  Q(R+"selon « L'Expiation », quel est le vrai châtiment de Napoléon Iᵉʳ ?",["Le coup d'État de son neveu en 1851","La défaite de Waterloo","L'exil à Sainte-Hélène","La retraite de Russie"],0,"Les défaites ne sont que des étapes ; le neveu « déshonore » le nom.",W("L'Expiation (poème)")),
  Q("Que dénonce Hugo dans « Melancholia » ?",["Le travail des enfants","La peine de mort","L'esclavage","La guerre"],0,"",W("Les Contemplations")),
  Q("Quel est le projet de La Légende des siècles ?",["Raconter l'histoire de l'humanité en poèmes","Raconter la vie de Napoléon","Décrire les paysages de Guernesey","Célébrer ses petits-enfants"],0,"",W("La Légende des siècles")),
  Q("Quel personnage biblique est poursuivi par l'œil de Dieu dans « La Conscience » ?",["Caïn","Abel","Noé","Moïse"],0,"",W("La Légende des siècles")),
  Q("De quel livre de la Bible s'inspire « Booz endormi » ?",["Le livre de Ruth","La Genèse","L'Exode","Le livre de Job"],0,"",W("Booz endormi")),
  Q("À qui Hugo consacre-t-il L'Art d'être grand-père ?",["À ses petits-enfants Georges et Jeanne","À Léopoldine","À Juliette Drouet","Au peuple de Paris"],0,"",W("L'Art d'être grand-père")),
 ]),
]

# ===================== MONTAIGNE =====================
montaigne = [
L("mtg-1","Les Essais : « Que sais-je ? »", P(
 "<b>Michel de Montaigne</b> (1533-1592), noble du Périgord, apprend le <b>latin</b> comme langue maternelle : son père avait interdit qu'on lui parle autrement. En <b>1571</b>, il se retire dans la tour de son château, au milieu de sa <b>bibliothèque</b>, dont il fait graver les poutres de maximes. Il y écrit les <b>Essais</b>, publiés en 1580 (livres I et II), complétés en 1588 (livre III) et réédités après sa mort, en 1595, par sa « fille d'alliance » <b>Marie de Gournay</b>.",
 "Le mot « essai » veut dire tentative, mise à l'épreuve : Montaigne essaie son jugement sur tous les sujets. Dans l'avis « Au lecteur », il prévient qu'il est lui-même la matière de son livre : c'est une œuvre de connaissance de soi, sans plan rigide. Sa devise, « <b>Que sais-je ?</b> », résume son <b>scepticisme</b> : il se méfie des certitudes et fait graver une balance en équilibre.",
 "Il réfléchit à l'éducation (mieux vaut une tête « bien faite » que « bien pleine »), à la mort (« philosopher, c'est apprendre à mourir ») et aux coutumes. Il est aussi un homme public : il est <b>maire de Bordeaux</b> de 1581 à 1585.",
 K("Montaigne (1533-1592) : latin comme langue maternelle, retraite dans sa tour-bibliothèque (1571). Essais : 1580, 1588, édition posthume de 1595 par Marie de Gournay. « Essai » = tentative ; « je suis moi-même la matière de mon livre ». Devise « Que sais-je ? », scepticisme. Tête bien faite plutôt que bien pleine. Maire de Bordeaux (1581-1585).")),
 [W("Essais (Montaigne)"), W("Michel de Montaigne")],
 [Q("Quelle langue Montaigne apprend-il comme langue maternelle ?",["Le latin","Le grec","L'occitan","L'italien"],0,"",W("Michel de Montaigne")),
  N("En quelle année paraissent les deux premiers livres des Essais ?",1580,"",W("Essais (Montaigne)")),
  Q("Que signifie le mot « essai » pour Montaigne ?",["Une tentative, une mise à l'épreuve de son jugement","Un traité scientifique","Un roman","Un recueil de lois"],0,"",W("Essais (Montaigne)")),
  Q("Quelle est la devise de Montaigne ?",["« Que sais-je ? »","« Je pense donc je suis »","« Connais-toi toi-même »","« Écrasons l'infâme »"],0,"",W("Michel de Montaigne")),
  Q("Quelle attitude philosophique résume cette devise ?",["Le scepticisme","Le stoïcisme pur","Le fanatisme","Le matérialisme"],0,"",W("Michel de Montaigne")),
  Q("Quelle ville Montaigne administre-t-il comme maire ?",["Bordeaux","Périgueux","Toulouse","Paris"],0,"De 1581 à 1585.",W("Michel de Montaigne")),
  Q("Qui publie l'édition posthume des Essais en 1595 ?",["Marie de Gournay","Étienne de La Boétie","Henri IV","Pascal"],0,"Sa « fille d'alliance ».",W("Marie de Gournay")),
  Q("Quelle est la matière des Essais, selon Montaigne lui-même ?",["Lui-même","L'histoire de France","La religion","Les sciences"],0,"",W("Essais (Montaigne)")),
  Q(R+"que veut dire préférer une tête « bien faite » à une tête « bien pleine » ?",["Former le jugement plutôt qu'accumuler des connaissances","Faire du sport","Apprendre par cœur","Lire beaucoup de livres"],0,"",W("Michel de Montaigne")),
 ]),
L("mtg-2","La Boétie, les cannibales et l'autre", P(
 "Montaigne a vécu une amitié exceptionnelle avec <b>Étienne de La Boétie</b>, auteur du <b>Discours de la servitude volontaire</b>, qui se demande pourquoi les peuples obéissent à un tyran. La Boétie meurt en 1563, à 32 ans. Pour expliquer leur amitié, Montaigne écrit : « Parce que c'était lui, parce que c'était moi. »",
 "Dans le chapitre « <b>Des cannibales</b> » (livre I), il évoque des Indiens du Brésil amenés à Rouen. Il renverse le regard : les Européens qui torturent au nom de la religion, en pleines guerres de Religion, sont-ils moins barbares que des peuples qui mangent leurs ennemis morts ? Il conclut que chacun appelle barbarie ce qui n'est pas de son usage. C'est l'une des premières réflexions sur le <b>relativisme culturel</b>.",
 "Dans « Des coches » (livre III), il dénonce les violences des conquistadors au Nouveau Monde. Ces réflexions influenceront les philosophes des Lumières et plus tard l'anthropologie, notamment Claude Lévi-Strauss.",
 K("Amitié avec La Boétie (Discours de la servitude volontaire), mort en 1563 : « Parce que c'était lui, parce que c'était moi. » « Des cannibales » : Indiens du Brésil, chacun appelle barbarie ce qui n'est pas de son usage, relativisme culturel. « Des coches » : violences des conquistadors.")),
 [W("Des cannibales"), W("Étienne de La Boétie")],
 [Q("Quel ami de Montaigne a écrit le Discours de la servitude volontaire ?",["Étienne de La Boétie","Pierre de Ronsard","Joachim du Bellay","François Rabelais"],0,"",W("Étienne de La Boétie")),
  Q("Quelle question pose le Discours de la servitude volontaire ?",["Pourquoi les peuples obéissent-ils à un tyran ?","Comment cultiver son jardin ?","La Terre tourne-t-elle ?","Faut-il croire en Dieu ?"],0,"",W("Discours de la servitude volontaire")),
  Q("Comment Montaigne explique-t-il son amitié avec La Boétie ?",["« Parce que c'était lui, parce que c'était moi »","« Qui se ressemble s'assemble »","« Les amis de mes amis sont mes amis »","« L'amitié est une âme en deux corps »"],0,"",W("Étienne de La Boétie")),
  N("En quelle année meurt La Boétie ?",1563,"",W("Étienne de La Boétie")),
  Q("De quel peuple parle le chapitre « Des cannibales » ?",["Des Indiens du Brésil","Des Aztèques","Des Turcs","Des Vikings"],0,"Rencontrés à Rouen.",W("Des cannibales")),
  Q(R+"quelle est la leçon principale de « Des cannibales » ?",["Chacun appelle barbarie ce qui n'est pas de son usage","Les cannibales doivent être convertis","L'Europe est la seule civilisation","Il faut coloniser le Brésil"],0,"Une pensée du relativisme culturel.",W("Des cannibales")),
  Q("Pendant quelles guerres Montaigne écrit-il, qui donnent du poids à sa critique de la barbarie européenne ?",["Les guerres de Religion","La guerre de Cent Ans","Les guerres d'Italie uniquement","La Fronde"],0,"",W("Guerres de Religion (France)")),
  Q("Quel chapitre dénonce les violences des conquistadors ?",["« Des coches »","« Des cannibales »","« De l'amitié »","« De l'institution des enfants »"],0,"",W("Essais (Montaigne)")),
 ]),
]

# ===================== ROUSSEAU =====================
rousseau = [
L("rou-1","Les Discours et Du contrat social (1762)", P(
 "<b>Jean-Jacques Rousseau</b> (1712-1778), né à <b>Genève</b>, devient célèbre en 1750 avec le <b>Discours sur les sciences et les arts</b>, qui remporte le concours de l'académie de Dijon en soutenant que le progrès des arts a corrompu les mœurs. Dans le <b>Discours sur l'origine de l'inégalité</b> (1755), il imagine un <b>état de nature</b> où l'homme était libre et bon ; c'est la <b>propriété</b>, quand le premier homme enclôt un terrain et dit « ceci est à moi », qui fait naître l'inégalité.",
 "<b>Du contrat social</b> (1762) s'ouvre sur une phrase célèbre : « L'homme est né libre, et partout il est dans les fers. » Rousseau cherche une forme d'association où chacun, en s'unissant à tous, reste aussi libre qu'avant. La solution est le <b>contrat social</b> : chacun se soumet à la <b>volonté générale</b>, qui vise l'intérêt commun et n'est pas la somme des intérêts particuliers. Le peuple est <b>souverain</b>.",
 "Rousseau se brouille avec les autres philosophes des Lumières, notamment <b>Voltaire</b>, qui se moque de son éloge de l'état de nature. Ses idées inspireront les révolutionnaires de 1789.",
 K("Rousseau (1712-1778), né à Genève. Discours sur les sciences et les arts (1750, prix de Dijon). Discours sur l'origine de l'inégalité (1755) : état de nature, la propriété source de l'inégalité. Du contrat social (1762) : « L'homme est né libre, et partout il est dans les fers », volonté générale, souveraineté du peuple. Brouille avec Voltaire.")),
 [W("Du contrat social"), W("Discours sur l'origine et les fondements de l'inégalité parmi les hommes")],
 [Q("Dans quelle ville est né Rousseau ?",["Genève","Paris","Lausanne","Lyon"],0,"",W("Jean-Jacques Rousseau")),
  Q("Que soutient le Discours sur les sciences et les arts ?",["Le progrès des arts et des sciences a corrompu les mœurs","Les sciences rendent l'homme meilleur","Il faut supprimer la monarchie","La religion est inutile"],0,"",W("Discours sur les sciences et les arts")),
  Q("Selon le second Discours, qu'est-ce qui fait naître l'inégalité ?",["La propriété","La religion","La nature","Le climat"],0,"",W("Discours sur l'origine et les fondements de l'inégalité parmi les hommes")),
  N("En quelle année paraît Du contrat social ?",1762,"La même année qu'Émile.",W("Du contrat social")),
  Q("Comment s'ouvre Du contrat social ?",["« L'homme est né libre, et partout il est dans les fers »","« Que sais-je ? »","« Il faut cultiver notre jardin »","« Je pense, donc je suis »"],0,"",W("Du contrat social")),
  Q("À quoi chacun se soumet-il dans le contrat social ?",["À la volonté générale","À la volonté du roi","À la loi divine","À la majorité des riches"],0,"",W("Volonté générale")),
  Q(R+"la volonté générale est-elle la somme des intérêts particuliers ?",["Non, elle vise l'intérêt commun","Oui, exactement","Oui, si tout le monde vote","Non, c'est la volonté du chef"],0,"Rousseau distingue volonté générale et « volonté de tous ».",W("Volonté générale")),
  Q("Qui détient la souveraineté selon Rousseau ?",["Le peuple","Le roi","Les philosophes","L'Église"],0,"",W("Du contrat social")),
  Q("Avec quel philosophe des Lumières Rousseau est-il célèbrement brouillé ?",["Voltaire","Montesquieu","Condorcet","Kant"],0,"",W("Jean-Jacques Rousseau")),
 ]),
L("rou-2","Émile, La Nouvelle Héloïse et Les Confessions", P(
 "<b>Julie ou la Nouvelle Héloïse</b> (1761), roman par lettres, raconte l'amour impossible entre Julie et son précepteur <b>Saint-Preux</b> sur les rives du lac Léman. C'est l'un des plus grands succès de librairie du siècle. <b>Émile ou De l'éducation</b> (1762) décrit l'éducation idéale d'un enfant, au plus près de la nature, en suivant ses étapes de développement.",
 "<b>Émile</b>, à cause de la « Profession de foi du vicaire savoyard », jugée contraire à la religion, est condamné et brûlé. Rousseau doit fuir et vit des années d'errance. Paradoxe souvent relevé : ce penseur de l'éducation a abandonné ses <b>cinq enfants</b>, nés de sa compagne <b>Thérèse Levasseur</b>, à l'hospice des Enfants-Trouvés.",
 "Dans <b>Les Confessions</b>, publiées après sa mort, il raconte sa vie avec une sincérité nouvelle, jusqu'à ses fautes : c'est l'un des textes fondateurs de l'<b>autobiographie</b> moderne. <b>Les Rêveries du promeneur solitaire</b>, son dernier livre, célèbrent la nature et la méditation. Il meurt en 1778 à Ermenonville et entre au <b>Panthéon</b> en 1794.",
 K("La Nouvelle Héloïse (1761) : roman par lettres, Julie et Saint-Preux, immense succès. Émile ou De l'éducation (1762) : éducation selon la nature ; condamné et brûlé, fuite. Cinq enfants abandonnés (Thérèse Levasseur). Les Confessions (posthumes) : autobiographie moderne. Les Rêveries du promeneur solitaire. Panthéon (1794).")),
 [W("Les Confessions (Rousseau)"), W("Émile ou De l'éducation")],
 [Q("Quelle forme a La Nouvelle Héloïse ?",["Un roman par lettres","Un poème épique","Une pièce de théâtre","Un traité politique"],0,"",W("Julie ou la Nouvelle Héloïse")),
  Q("Comment s'appelle l'amant de Julie dans La Nouvelle Héloïse ?",["Saint-Preux","Émile","Candide","Valmont"],0,"Valmont est dans Les Liaisons dangereuses.",W("Julie ou la Nouvelle Héloïse")),
  Q("De quoi traite Émile ?",["De l'éducation","De la politique","De la religion uniquement","De la botanique"],0,"",W("Émile ou De l'éducation")),
  Q("Quel passage d'Émile provoque sa condamnation ?",["La Profession de foi du vicaire savoyard","La description de l'état de nature","Le portrait de Sophie","Le chapitre sur les sciences"],0,"",W("Émile ou De l'éducation")),
  Q(R+"quel paradoxe reproche-t-on souvent à Rousseau ?",["Penseur de l'éducation, il a abandonné ses cinq enfants","Ennemi des livres, il en a beaucoup écrit","Genevois, il détestait la Suisse","Philosophe, il ne savait pas lire"],0,"",W("Jean-Jacques Rousseau")),
  Q("Quel genre littéraire Les Confessions contribuent-elles à fonder ?",["L'autobiographie moderne","Le roman policier","La science-fiction","Le conte philosophique"],0,"",W("Les Confessions (Rousseau)")),
  Q("Quel est le dernier livre de Rousseau ?",["Les Rêveries du promeneur solitaire","Du contrat social","Émile","La Nouvelle Héloïse"],0,"",W("Les Rêveries du promeneur solitaire")),
  N("En quelle année Rousseau entre-t-il au Panthéon ?",1794,"",W("Jean-Jacques Rousseau")),
  Q("Où se déroule La Nouvelle Héloïse ?",["Au bord du lac Léman","À Paris","En Italie","Sur une île déserte"],0,"",W("Julie ou la Nouvelle Héloïse")),
 ]),
]

# ===================== STENDHAL =====================
stendhal = [
L("std-1","Le Rouge et le Noir (1830)", P(
 "<b>Stendhal</b>, de son vrai nom <b>Henri Beyle</b> (1783-1842), né à Grenoble, a suivi Napoléon dans ses campagnes. <b>Le Rouge et le Noir</b> (1830), sous-titré « Chronique de 1830 », s'inspire d'un fait divers réel, l'affaire Berthet. <b>Julien Sorel</b>, fils ambitieux d'un charpentier de Verrières, admirateur secret de Napoléon, devient précepteur chez le maire, M. de Rênal, et séduit sa femme, <b>Madame de Rênal</b>.",
 "Il passe ensuite par le séminaire de Besançon, puis devient secrétaire du marquis de La Mole à Paris et séduit sa fille, l'orgueilleuse <b>Mathilde</b>. Sur le point d'épouser Mathilde, il est dénoncé par une lettre de Madame de Rênal. Fou de rage, il lui tire dessus dans une église. Condamné à mort, il refuse de se défendre et est <b>guillotiné</b>.",
 "Le titre est souvent interprété comme l'opposition entre l'armée (le rouge) et l'Église (le noir), deux voies d'ascension sociale. Stendhal y définit aussi le roman comme « un miroir qu'on promène le long d'un chemin ».",
 K("Stendhal (Henri Beyle, 1783-1842), né à Grenoble. Le Rouge et le Noir (1830), « Chronique de 1830 », inspiré de l'affaire Berthet. Julien Sorel, fils de charpentier, Verrières, Madame de Rênal, séminaire de Besançon, Mathilde de La Mole. Coup de feu, guillotine. Rouge (armée) et noir (Église). Le roman comme miroir.")),
 [W("Le Rouge et le Noir")],
 [Q("Quel est le vrai nom de Stendhal ?",["Henri Beyle","Henri Brulard","Marie-Henri de La Mole","Julien Sorel"],0,"Henri Brulard est le héros de son autobiographie.",W("Stendhal")),
  N("En quelle année paraît Le Rouge et le Noir ?",1830,"",W("Le Rouge et le Noir")),
  Q("Quel est le métier du père de Julien Sorel ?",["Charpentier","Paysan","Notaire","Soldat"],0,"Il possède une scierie.",W("Le Rouge et le Noir")),
  Q("Quel héros Julien Sorel admire-t-il en secret ?",["Napoléon","Louis XVIII","Robespierre","Charlemagne"],0,"",W("Julien Sorel")),
  Q("Quelle femme Julien séduit-il en premier, comme précepteur ?",["Madame de Rênal","Mathilde de La Mole","Clélia Conti","La Sanseverina"],0,"",W("Le Rouge et le Noir")),
  Q("Comment finit Julien Sorel ?",["Guillotiné","Tué en duel","Marié à Mathilde","Évêque de Besançon"],0,"",W("Julien Sorel")),
  Q(R+"que symbolisent souvent le rouge et le noir du titre ?",["L'armée et l'Église, deux voies d'ascension sociale","Le sang et la mort","Le jour et la nuit","La roulette et le jeu"],0,"L'interprétation la plus courante, Stendhal ne l'a pas expliquée.",W("Le Rouge et le Noir")),
  Q("Comment Stendhal définit-il le roman ?",["Un miroir qu'on promène le long d'un chemin","Une lampe dans la nuit","Un tableau de famille","Une fenêtre sur le rêve"],0,"",W("Le Rouge et le Noir")),
  Q("De quoi s'inspire Le Rouge et le Noir ?",["D'un fait divers réel, l'affaire Berthet","De la vie de Napoléon","D'une pièce de Shakespeare","D'un conte de Voltaire"],0,"",W("Le Rouge et le Noir")),
 ]),
L("std-2","La Chartreuse de Parme et la cristallisation", P(
 "<b>La Chartreuse de Parme</b> (1839), dictée en une cinquantaine de jours, suit le jeune Italien <b>Fabrice del Dongo</b>. Enthousiaste, il part rejoindre Napoléon et assiste à la bataille de <b>Waterloo</b> sans rien y comprendre : Stendhal décrit la bataille du point de vue confus d'un individu, une scène célèbre. À Parme, protégé par sa tante, la <b>duchesse Sanseverina</b>, et le comte Mosca, il est emprisonné dans la tour Farnèse, où il tombe amoureux de <b>Clélia Conti</b>, la fille du gouverneur. Balzac salue le roman dans un long article.",
 "Dans l'essai <b>De l'amour</b> (1822), Stendhal décrit la <b>cristallisation</b> : comme un rameau jeté dans une mine de sel de Salzbourg se couvre de cristaux brillants, l'amoureux pare l'être aimé de mille perfections imaginaires.",
 "Lors d'un voyage à <b>Florence</b> en 1817, il raconte avoir été pris de vertiges devant tant de chefs-d'œuvre : on parle depuis du « <b>syndrome de Stendhal</b> ». Consul de France à Civitavecchia, il aimait tant l'Italie qu'il fit graver sur sa tombe : « Arrigo Beyle, Milanese ».",
 K("La Chartreuse de Parme (1839), écrite en une cinquantaine de jours : Fabrice del Dongo, Waterloo vu de l'intérieur, la Sanseverina, Mosca, la tour Farnèse, Clélia Conti. De l'amour (1822) : la cristallisation (rameau de Salzbourg). Syndrome de Stendhal (Florence, 1817). Épitaphe « Arrigo Beyle, Milanese ».")),
 [W("La Chartreuse de Parme"), W("Syndrome de Stendhal")],
 [N("En quelle année paraît La Chartreuse de Parme ?",1839,"",W("La Chartreuse de Parme")),
  Q("Comment s'appelle le héros de La Chartreuse de Parme ?",["Fabrice del Dongo","Julien Sorel","Lucien Leuwen","Octave de Malivert"],0,"",W("La Chartreuse de Parme")),
  Q("À quelle bataille Fabrice assiste-t-il sans la comprendre ?",["Waterloo","Austerlitz","Marengo","Wagram"],0,"",W("La Chartreuse de Parme")),
  Q(R+"qu'a de novateur la scène de Waterloo dans La Chartreuse de Parme ?",["Elle montre la bataille du point de vue confus d'un individu","Elle est racontée par Napoléon","Elle est écrite en vers","Elle décrit une victoire française"],0,"Tolstoï s'en inspirera pour Guerre et Paix.",W("La Chartreuse de Parme")),
  Q("De qui Fabrice tombe-t-il amoureux dans la tour Farnèse ?",["Clélia Conti","La Sanseverina","Mathilde de La Mole","Madame de Rênal"],0,"",W("La Chartreuse de Parme")),
  Q("En combien de temps environ Stendhal dicte-t-il La Chartreuse de Parme ?",["Une cinquantaine de jours","Dix ans","Une semaine","Trois ans"],0,"",W("La Chartreuse de Parme")),
  Q("Que désigne la « cristallisation » chez Stendhal ?",["Le fait de parer l'être aimé de perfections imaginaires","La fin d'un amour","Un procédé chimique","Le style de ses phrases"],0,"",W("De l'amour (Stendhal)")),
  Q("Qu'est-ce que le « syndrome de Stendhal » ?",["Un malaise devant une profusion d'œuvres d'art","Une passion pour Napoléon","Une peur des voyages","Une maladie des écrivains"],0,"Ressenti à Florence en 1817.",W("Syndrome de Stendhal")),
  Q("Quel écrivain salue La Chartreuse de Parme dans un long article ?",["Balzac","Hugo","Flaubert","Zola"],0,"",W("La Chartreuse de Parme")),
 ]),
]

# ===================== RIMBAUD =====================
rimbaud = [
L("rim-1","Les poèmes de l'adolescence et la Lettre du voyant", P(
 "<b>Arthur Rimbaud</b> (1854-1891), né à <b>Charleville</b>, écrit presque toute son œuvre entre 15 et 20 ans. En 1870, il fugue plusieurs fois et compose « <b>Le Dormeur du val</b> » : un jeune soldat semble dormir dans un vallon paisible, mais le dernier vers révèle « deux trous rouges au côté droit ». Il écrit aussi « <b>Ma Bohème</b> », sur ses vagabondages.",
 "Le <b>15 mai 1871</b>, dans la « <b>Lettre du voyant</b> » adressée à Paul Demeny, il affirme que le poète doit se faire <b>voyant</b> par un long « dérèglement de tous les sens », et lance : « <b>Je est un autre</b> ». Dans le sonnet « <b>Voyelles</b> », il attribue une couleur à chaque voyelle : A noir, E blanc, I rouge, U vert, O bleu.",
 "Il envoie ses poèmes à <b>Verlaine</b>, qui l'invite à Paris en septembre 1871. Il y apporte « <b>Le Bateau ivre</b> », cent alexandrins où un bateau qui a perdu ses haleurs dérive dans des visions éblouissantes.",
 K("Rimbaud (1854-1891), Charleville, œuvre écrite entre 15 et 20 ans. « Le Dormeur du val » (1870) : le soldat mort, « deux trous rouges ». « Ma Bohème ». Lettre du voyant (15 mai 1871) : dérèglement de tous les sens, « Je est un autre ». « Voyelles » : A noir, E blanc, I rouge, U vert, O bleu. « Le Bateau ivre », 100 alexandrins, arrivée chez Verlaine (1871).")),
 [W("Arthur Rimbaud"), W("Le Dormeur du val")],
 [Q("Dans quelle ville est né Rimbaud ?",["Charleville","Metz","Reims","Paris"],0,"",W("Arthur Rimbaud")),
  Q("Que découvre-t-on à la fin du « Dormeur du val » ?",["Le soldat est mort","Le soldat rêve de sa mère","Le soldat est un enfant","Le val est en feu"],0,"« Deux trous rouges au côté droit ».",W("Le Dormeur du val")),
  N("En quelle année Rimbaud écrit-il la Lettre du voyant ?",1871,"Le 15 mai 1871.",W("Lettres du voyant")),
  Q("Quelle formule célèbre figure dans la Lettre du voyant ?",["« Je est un autre »","« Que sais-je ? »","« L'enfer, c'est les autres »","« Changer la vie »"],0,"« Changer la vie » est aussi de Rimbaud, mais dans Une saison en enfer.",W("Lettres du voyant")),
  Q("Comment le poète doit-il se faire voyant, selon Rimbaud ?",["Par un long dérèglement de tous les sens","Par la prière","Par l'étude du latin","Par le voyage en Orient"],0,"",W("Lettres du voyant")),
  Q("Quelle couleur Rimbaud attribue-t-il au A dans « Voyelles » ?",["Noir","Rouge","Bleu","Blanc"],0,"A noir, E blanc, I rouge, U vert, O bleu.",W("Voyelles (sonnet)")),
  Q("Quel poète invite Rimbaud à Paris en 1871 ?",["Paul Verlaine","Victor Hugo","Stéphane Mallarmé","Théophile Gautier"],0,"",W("Paul Verlaine")),
  N("Combien de vers compte « Le Bateau ivre » ?",100,"25 quatrains d'alexandrins.",W("Le Bateau ivre")),
  Q(R+"quel effet produit la fin du « Dormeur du val » ?",["Un retournement brutal qui dénonce la guerre","Une fin heureuse","Une énigme sans réponse","Un appel à la vengeance"],0,"Toute la douceur du poème prépare ce choc.",W("Le Dormeur du val")),
 ]),
L("rim-2","Une saison en enfer, les Illuminations et le silence", P(
 "La liaison tumultueuse de Rimbaud et Verlaine les mène à Londres et à Bruxelles. En <b>juillet 1873</b>, à Bruxelles, Verlaine, ivre, tire deux coups de revolver sur Rimbaud et le blesse au poignet. Verlaine est condamné à <b>deux ans de prison</b>.",
 "La même année, Rimbaud publie à compte d'auteur <b>Une saison en enfer</b>, le seul livre qu'il ait lui-même fait éditer, récit en prose poétique d'une crise intérieure. Les <b>Illuminations</b>, poèmes en prose visionnaires, sont publiées en 1886 par les soins de Verlaine, sans que Rimbaud s'en soucie.",
 "Car vers <b>20 ans</b>, Rimbaud cesse d'écrire. Il voyage, puis devient commerçant en Afrique de l'Est, à <b>Harar</b>, en Éthiopie, où il fait notamment du commerce d'armes. Atteint d'une tumeur au genou, il est rapatrié, amputé de la jambe et meurt à <b>Marseille</b> en <b>1891</b>, à 37 ans, sans connaître la célébrité qui grandissait à Paris.",
 K("Juillet 1873, Bruxelles : Verlaine tire sur Rimbaud (poignet), deux ans de prison. Une saison en enfer (1873) : seul livre publié par Rimbaud lui-même. Illuminations : poèmes en prose publiés par Verlaine en 1886. Silence vers 20 ans, commerce à Harar (Éthiopie). Amputé, mort à Marseille (1891), à 37 ans.")),
 [W("Une saison en enfer"), W("Illuminations (Rimbaud)")],
 [Q("Où Verlaine tire-t-il sur Rimbaud en 1873 ?",["À Bruxelles","À Londres","À Paris","À Charleville"],0,"",W("Arthur Rimbaud")),
  Q("À quelle peine Verlaine est-il condamné ?",["Deux ans de prison","Une amende","L'exil","Six mois avec sursis"],0,"",W("Paul Verlaine")),
  N("En quelle année paraît Une saison en enfer ?",1873,"",W("Une saison en enfer")),
  Q("Quelle particularité a Une saison en enfer ?",["C'est le seul livre publié par Rimbaud lui-même","C'est un recueil de sonnets","Il a été écrit par Verlaine","Il a été brûlé avant publication"],0,"À compte d'auteur.",W("Une saison en enfer")),
  Q("Qui publie les Illuminations en 1886 ?",["Verlaine","Rimbaud lui-même","Mallarmé","Hugo"],0,"",W("Illuminations (Rimbaud)")),
  Q("Quelle forme ont les Illuminations ?",["Des poèmes en prose","Des sonnets","Une tragédie","Un roman"],0,"",W("Illuminations (Rimbaud)")),
  Q("Dans quelle ville d'Éthiopie Rimbaud fait-il du commerce ?",["Harar","Addis-Abeba","Aden","Djibouti"],0,"Aden, au Yémen, fut aussi une étape.",W("Arthur Rimbaud")),
  N("À quel âge Rimbaud meurt-il ?",37,"À Marseille, en 1891.",W("Arthur Rimbaud")),
  Q(R+"qu'a de singulier la carrière littéraire de Rimbaud ?",["Il cesse d'écrire vers 20 ans et devient commerçant","Il n'a écrit qu'après 40 ans","Il a écrit uniquement en latin","Il a été académicien"],0,"",W("Arthur Rimbaud")),
 ]),
]

AUT4_IMG = {
 "hug-5":[IMG("La Légende des siècles par Victor Hugo. 2017.0.105.2.jpg","Image populaire illustrant La Légende des siècles, vers 1859 (Paris Musées).","CC0")],
 "mtg-1":[IMG("Montaigne-Dumonstier.jpg","Michel de Montaigne, portrait attribué à Daniel Dumonstier, vers 1578.")],
 "rou-1":[IMG("Maurice Quentin de La Tour - Portrait of Jean-Jacques Rousseau - WGA12360.jpg","Jean-Jacques Rousseau au pastel par Maurice Quentin de La Tour, 1753.")],
 "std-1":[IMG("Stendhal.jpg","Stendhal peint par Olof Johan Södermark, 1840.")],
 "rim-1":[IMG("Carjat Arthur Rimbaud 1872.jpg","Arthur Rimbaud photographié par Étienne Carjat, vers 1872.")],
}
