// =========================================================================
// BASE DE DONNÉES COMPLÈTE — CHANTS MILITAIRES & TRADITIONS (L. GAUD)
// =========================================================================
// Pour ajouter un nouveau chant : copiez un bloc { titre: "...", ... },
// à l'intérieur de CHANTS_DATA et enregistrez le fichier.
// =========================================================================

const CHANTS_DATA = [
  {
    titre: "Adieu Bel-Abbès",
    categorie: "Légion Étrangère",
    historique: "Chant traditionnel de la Légion Étrangère évoquant le départ de Sidi-Bel-Abbès, maison mère de la Légion en Algérie jusqu'en 1962.",
    paroles: `Adieu Bel-Abbès, adieu nos amours,
Nous partons demain pour toujours !
Adieu les filles, adieu le vin blanc,
Nous partons pour le régiment.

Refrain :
C'est nous les gars de la Légion,
Toujours prêts à marcher au canon !
Sous le soleil brûlant d'Afrique,
Nous chantons notre chant héroïque.`
  },
  {
    titre: "Adieu du Bataillon de Choc",
    categorie: "Parachutistes & Commandos",
    historique: "Chant de tradition des commandos et du Bataillon de Choc créé en 1943 en Afrique du Nord.",
    paroles: `Adieu camarades, il faut nous quitter,
Le devoir nous appelle vers d'autres combats.
Mais dans nos cœurs restera gravée
La fierté d'avoir servi au Bataillon de Choc !

Refrain :
Choc en avant ! Toujours plus haut,
Pour la France et pour notre drapeau !`
  },
  {
    titre: "Ceux du Liban",
    categorie: "Parachutistes & Commandos",
    historique: "Chant dédié aux soldats français engagés au Liban (FINUL et Force Multinationale, notamment l'attentat du Drakkar en 1983).",
    paroles: `Ils étaient jeunes, ils étaient fiers,
Sous le béret rouge ou le képi blanc,
Partis servir sur cette terre
Au bord des flots bleus du Liban.

Refrain :
N'oublions jamais ceux du Liban,
Tombés pour la paix et l'honneur,
Leur souvenir reste vivant
À jamais gravé dans nos cœurs.`
  },
  {
    titre: "Chant des Coloniaux",
    categorie: "Tradition & Cavalerie",
    historique: "Chant des Troupes Coloniales (devenues Troupes de Marine), célébrant les campagnes outre-mer.",
    paroles: `Nous sommes les gars des Coloniales,
Toujours prêts à franchir les mers,
Sous les tropiques et les rafales,
Fiers de porter l'ancre d'or clair !

Refrain :
En avant les Marsouins, les Bigors en avant !
Pour l'honneur du drapeau et du régiment !`
  },
  {
    titre: "Chant du 1er R.E.C.",
    categorie: "Légion Étrangère",
    historique: "Chant de tradition du 1er Régiment Étranger de Cavalerie (Royal Étranger), créé en 1921.",
    paroles: `Combien de fois sur la piste sauvage,
Sous le soleil ou sous l'ouragan,
Nous avons vu passer avec courage
Les cavaliers du Premier Régiment.

Refrain :
Premier Étranger de Cavalerie,
Fidèle à ta devise : « Nec Pluribus Impar »,
Pour la Légion et pour la Patrie,
Tu charges toujours sans retard !`
  },
  {
    titre: "Chant du 3ème R.E.I.",
    categorie: "Légion Étrangère",
    historique: "Marche du 3ème Régiment Étranger d'Infanterie, régiment le plus décoré de la Légion Étrangère, héritier du RMLE.",
    paroles: `Debout les gars du Troisième Étranger,
Voici l'instant de montrer votre ardeur !
Pour la Légion il faut tout affronter,
Marchons toujours au chemin de l'honneur.

Refrain :
Troisième Étranger, régiment de gloire,
De Verdun jusqu'à Dien Bien Phu,
Ton drapeau porte la victoire
De ceux qui n'ont jamais reculé !`
  },
  {
    titre: "Debout, les paras !",
    categorie: "Parachutistes & Commandos",
    historique: "Chant emblématique des troupes aéroportées françaises, composé durant les campagnes d'Indochine et d'Algérie.",
    paroles: `Debout les paras, le clairon a sonné,
La nuit s'achève et l'aube va briller.
Prenez vos sacs, ajustez vos harnais,
L'avion attend, nous sommes tous parés.

Refrain :
Debout les paras, sautons dans la nuit,
L'orage gronde et l'ennemi s'enfuit !
Sous la coupole qui s'ouvre dans les cieux,
Nous descendons victorieux !`
  },
  {
    titre: "En Algérie",
    categorie: "Légion Étrangère",
    historique: "Chant de marche évoquant les campagnes d'Afrique du Nord.",
    paroles: `En Algérie, sous le soleil brûlant,
Nous avons marché des jours et des nuits,
Le sac au dos, le fusil en avant,
Loin de la France et loin de nos amis.`
  },
  {
    titre: "En passant par la portière",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel de bivouac et de popote, très populaire dans les écoles militaires.",
    paroles: `En passant par la portière,
La portière du wagon,
J'ai aperçu la bergère
Qui gardait ses blancs moutons...

Refrain :
Ah ! Quel plaisir d'être militaire,
Quand on a le cœur joyeux !`
  },
  {
    titre: "Futur O.A.",
    categorie: "Tradition & Cavalerie",
    historique: "Chant des élèves officiers d'active (Saint-Cyr et écoles d'armes).",
    paroles: `Toi qui veux devenir un jour
Un brillant officier d'active,
Écoute bien ce chant d'amour
Avant que l'épreuve n'arrive.

Refrain :
Pour le casoar et les gants blancs,
Nous marcherons toujours au premier rang !`
  },
  {
    titre: "J'ai du bon tabac",
    categorie: "Historique & Révolution",
    historique: "Air traditionnel français du XVIIIe siècle (attribué à l'abbé de L'Attaignant), repris comme pas cadencé.",
    paroles: `J'ai du bon tabac dans ma tabatière,
J'ai du bon tabac, tu n'en auras pas.
J'en ai du fin et du bien râpé,
Mais ce n'est pas pour ton vilain nez !`
  },
  {
    titre: "L'Adieu Suisse",
    categorie: "Historique & Révolution",
    historique: "Chant des régiments suisses au service de la France sous l'Ancien Régime et l'Empire.",
    paroles: `Adieu chères montagnes,
Adieu pays natal,
Nous quittons nos campagnes
Pour le service royal.

Refrain :
Honneur et Fidélité,
Telle est notre devise à jamais !`
  },
  {
    titre: "L'Alsace et la Lorraine",
    categorie: "Historique & Révolution",
    historique: "Chant patriotique composé après 1871 (paroles de Villemer et Delormel, musique de Ben Tayoux).",
    paroles: `France, à bientôt ! car la sainte espérance
Emplit nos cœurs en te disant adieu.
En attendant l'heure de délivrance,
Pour l'avenir nous allons prier Dieu.

Refrain :
Vous n'aurez pas l'Alsace et la Lorraine,
Et malgré vous nous resterons Français !
Vous avez pu germaniser la plaine,
Mais notre cœur, vous ne l'aurez jamais !`
  },
  {
    titre: "L'Épaulette",
    categorie: "Tradition & Cavalerie",
    historique: "Chant célébrant l'obtention du grade d'officier et le port de l'épaulette.",
    paroles: `Quand on reçoit l'épaulette,
C'est un grand jour d'honneur,
La jeunesse est en fête
Et bat plus fort le cœur !`
  },
  {
    titre: "La Blanche Hermine",
    categorie: "Historique & Révolution",
    historique: "Chant composé par Gilles Servat en 1970, largement repris dans les traditions militaires des régiments de l'Ouest.",
    paroles: `J'ai rencontré ce matin devant la haie de mon champ
Une troupe de marins, d'ouvriers, de paysans.
Où allez-vous camarades avec vos fusils chargés ?
Nous tendrons des embuscades, viens rejoindre notre armée.

Refrain :
Ma mie dit que c'est folie d'aller faire la guerre aux Francs,
Moi je dis que c'est folie d'être enchaîné plus longtemps.
Elle aura bien de la peine pour sûr si je suis tué,
Mais la Blanche Hermine est libre, et la Bretagne est sauvée !`
  },
  {
    titre: "La Carmagnole",
    categorie: "Historique & Révolution",
    historique: "Chant révolutionnaire de 1792 célébrant les victoires des armées de la République.",
    paroles: `Dansons la Carmagnole,
Vive le son, vive le son,
Dansons la Carmagnole,
Vive le son du canon !`
  },
  {
    titre: "La Fille",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel de marche et de bivouac.",
    paroles: `C'était une jeune fille
Qui s'en allait au marché,
En chantant sa ritournelle
Tout le long du sentier...`
  },
  {
    titre: "La Madelon",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Célèbre chanson créée en 1914 (paroles de Louis Bousquet, musique de Camille Robert), devenue l'hymne des Poilus de 14-18.",
    paroles: `Pour le repos, le plaisir du militaire,
Il est là-bas à deux pas de la forêt
Une maison aux murs tout couverts de lierre
« Aux Tourlourous » c'est le nom du cabaret.
La servante est jeune et gentille,
Légère comme un papillon.
Comme son vin son œil pétille,
Nous l'appelons la Madelon !

Refrain :
Quand Madelon vient nous servir à boire,
Sous la tonnelle on frôle son jupon,
Et chacun lui raconte une histoire,
Une histoire à sa façon.
La Madelon pour nous n'est pas sévère,
Quand on lui prend la taille ou le menton,
Elle rit, c'est tout le mal qu'elle sait faire,
Madelon, Madelon, Madelon !`
  },
  {
    titre: "La Semaine du Légionnaire",
    categorie: "Légion Étrangère",
    historique: "Chant humoristique de la Légion Étrangère décrivant les corvées et exercices de chaque jour de la semaine.",
    paroles: `Le lundi c'est l'exercice,
Le mardi c'est le terrain,
Le mercredi c'est la piste,
Le jeudi c'est le ravin,
Le vendredi la revue,
Le samedi les corvées,
Et le dimanche on salue
Le drapeau du régiment !`
  },
  {
    titre: "Le Boudin",
    categorie: "Légion Étrangère",
    historique: "Marche officielle de la Légion Étrangère depuis 1863, jouée au pas lent de 88 pas par minute.",
    paroles: `Tiens, voilà du boudin, voilà du boudin, voilà du boudin,
Pour les Alsaciens, les Suisses et les Lorrains.
Pour les Belges y'en a plus, pour les Belges y'en a plus,
Ce sont des tireurs au cul.

Nous sommes des dégourdis,
Nous sommes des lascars
Des types pas ordinaires.
Nous avons souvent notre cafard,
Nous sommes des Légionnaires !`
  },
  {
    titre: "Le Chant du Départ",
    categorie: "Historique & Révolution",
    historique: "Chant révolutionnaire écrit en 1794 par Marie-Joseph Chénier sur une musique d'Étienne Nicolas Méhul. Hymne officiel sous le Premier Empire.",
    paroles: `La victoire en chantant nous ouvre la barrière,
La Liberté guide nos pas.
Et du Nord au Midi la trompette guerrière
A sonné l'heure des combats.
Tremblez ennemis de la France,
Rois ivres de sang et d'orgueil !
Le peuple souverain s'avance :
Tyrans, descendez au cercueil !

Refrain :
La République nous appelle,
Sachons vaincre ou sachons périr ;
Un Français doit vivre pour elle,
Pour elle un Français doit mourir !`
  },
  {
    titre: "Le Cor",
    categorie: "Tradition & Cavalerie",
    historique: "Poème d'Alfred de Vigny (1825) mis en musique, chant de tradition des Chasseurs à pied et alpins.",
    paroles: `J'aime le son du cor, le soir, au fond des bois,
Soit qu'il chante les pleurs de la biche aux abois,
Ou l'adieu du chasseur que l'écho faible accueille
Et que le vent du nord porte de feuille en feuille...`
  },
  {
    titre: "Le Cri du Poilu",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Chant des tranchées de la Première Guerre mondiale.",
    paroles: `Debout les morts, debout les gars des tranchées,
Voici l'assaut qui sonne au clairon clair !
Pour la Patrie et nos terres sacrées,
Nous marcherons sous le feu et le fer !`
  },
  {
    titre: "Le Dolo Cornu",
    categorie: "Tradition & Cavalerie",
    historique: "Chant de tradition des élèves officiers et des écoles militaires.",
    paroles: `C'est le Dolo cornu qui passe,
Faites place, faites place !
Il a le sabre au côté
Et le képi bien planté !`
  },
  {
    titre: "Le Forban",
    categorie: "Tradition & Cavalerie",
    historique: "Chant de marine et d'aventure repris dans les unités amphibies et de marine.",
    paroles: `Nous étions trente marins,
Hardis compagnons de mer,
Qui naviguions sans chagrin
Sur les flots bleus et amers !`
  },
  {
    titre: "Le Fromage",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel de salle de garde et de popote.",
    paroles: `Le fromage de Hollande,
Mesdames, il est bien bon !
Quand il est fait de commande
À la mode de chez nous !`
  },
  {
    titre: "Le Mousquetaire",
    categorie: "Historique & Révolution",
    historique: "Chant évoquant les Mousquetaires du Roi et l'esprit chevaleresque.",
    paroles: `Fier mousquetaire à la cape flottante,
L'épée au clair et le cœur sans détour,
Tu vas chantant sur la route brillante
Pour ton drapeau, ton honneur et l'amour !`
  },
  {
    titre: "Le Pauvre Aveugle",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel humoristique de bivouac.",
    paroles: `Ayez pitié d'un pauvre aveugle
Qui n'y voit goutte en plein midi,
Mais qui retrouve sa lumière
Dès qu'on lui verse du bon vin gris !`
  },
  {
    titre: "Le Pinard",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Chant emblématique de la Grande Guerre célébrant le ravitaillement des Poilus.",
    paroles: `Le pinard, c'est de la vinasse,
Ça réchauffe par où ça passe !
Vas-y Bidasse, remplis mon quart,
Vive le pinard, vive le pinard !`
  },
  {
    titre: "Le Régiment de Sambre-et-Meuse",
    categorie: "Historique & Révolution",
    historique: "Marche militaire composée en 1870 par Robert Planquette sur des paroles de Paul Cézano, en hommage à l'armée révolutionnaire de Sambre-et-Meuse.",
    paroles: `Tous ces fiers enfants de la Gaule
Allaient sans trêve et sans repos,
Avec leur fusil sur l'épaule,
Courage au cœur et sac au dos.
La gloire était leur nourriture,
Ils étaient sans pain, sans souliers,
La nuit, ils couchaient sur la dure
Avec leur sac pour oreiller.

Refrain :
Le régiment de Sambre-et-Meuse
Marchait toujours au cri de « Liberté ! »
Cherchant la route glorieuse
Qui l'a conduit à l'immortalité !`
  },
  {
    titre: "Le Wagon de Pines",
    categorie: "Paillard & Bivouac",
    historique: "Chant paillard classique de fin de soirée en popote.",
    paroles: `C'était un train de marchandises
Qui s'en allait vers le Midi,
Chargé de drôles de friandises
Pour les joyeux gars du pays...`
  },
  {
    titre: "Légionnaire de l'Afrique",
    categorie: "Légion Étrangère",
    historique: "Chant de tradition des régiments étrangers stationnés en Afrique.",
    paroles: `Légionnaire de l'Afrique,
Sous le ciel bleu du Sahara,
Tu poursuis ta marche héroïque
Sans jamais fléchir d'un seul pas !`
  },
  {
    titre: "Les Cailloux",
    categorie: "Légion Étrangère",
    historique: "Chant évoquant les pistes rocailleuses du djebel et du désert.",
    paroles: `Sur les cailloux de la piste,
Nous marchons depuis ce matin,
Le Légionnaire n'est jamais triste
Quand il chante sur le chemin !`
  },
  {
    titre: "Les Commandos",
    categorie: "Parachutistes & Commandos",
    historique: "Chant des unités commandos de l'armée française.",
    paroles: `Dans la nuit noire et silencieuse,
Les commandos avancent sans bruit,
Portant la flamme glorieuse
De ceux qui veillent sur le pays !`
  },
  {
    titre: "Les Compagnons d'Athéna",
    categorie: "Tradition & Cavalerie",
    historique: "Chant de promotion des écoles militaires.",
    paroles: `Sous l'égide de la déesse,
Nous sommes unis par l'honneur,
Prêts à tenir notre promesse
Avec courage et avec cœur !`
  },
  {
    titre: "Les Fines",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel de table et de popote.",
    paroles: `À la santé des camarades,
Levons nos verres jusqu'au bord !
Qu'on entonne nos sérénades
Et qu'on chante encore plus fort !`
  },
  {
    titre: "Les Grèves",
    categorie: "Historique & Révolution",
    historique: "Chant historique évoquant la côte bretonne et normande.",
    paroles: `Sur les grèves de Bretagne,
Où souffle le grand vent du nord,
Les gars quittent la campagne
Pour s'embarquer loin du port.`
  },
  {
    titre: "Les Hussards de Bercheny",
    categorie: "Tradition & Cavalerie",
    historique: "Chant du 1er Régiment de Hussards Parachutistes (Bercheny), créé en 1720.",
    paroles: `Hussards de Bercheny, cavaliers d'aventure,
Sous le dolman bleu ciel et le shako léger,
Vous avez chevauché par toute la nature,
Toujours prêts à charger au plus fort du danger !`
  },
  {
    titre: "Les Litanies de Sainte Barbe",
    categorie: "Tradition & Cavalerie",
    historique: "Chant en l'honneur de Sainte Barbe, sainte patronne des artilleurs, sapeurs, pompiers et transmetteurs.",
    paroles: `Ô Sainte Barbe, notre patronne,
Protège tes enfants du feu et de l'éclair,
Toi dont le nom partout résonne
Sur la terre, sur l'onde et dans les airs !`
  },
  {
    titre: "Les Mousquetaires",
    categorie: "Historique & Révolution",
    historique: "Chant de tradition célébrant la devise « Un pour tous, tous pour un ».",
    paroles: `Un pour tous et tous pour un,
Telle est la loi des Mousquetaires !
Nous marchons sur le même chemin
En vrais compagnons, en vrais frères !`
  },
  {
    titre: "Loin de chez nous",
    categorie: "Légion Étrangère",
    historique: "Chant nostalgique des troupes engagées en opérations extérieures.",
    paroles: `Loin de chez nous, sous d'autres cieux,
Nous pensons à ceux qui nous aiment,
Mais le devoir est impérieux
Et notre ardeur reste la même.`
  },
  {
    titre: "Marche du 1er Commando de France",
    categorie: "Parachutistes & Commandos",
    historique: "Chant du 1er Groupe de Commandos de France constitué en 1944 pour la libération du territoire.",
    paroles: `Debout Commandos de France,
L'heure de la délivrance a sonné !
Pour la Patrie et l'espérance,
En avant vers la liberté !`
  },
  {
    titre: "Marie-Dominique",
    categorie: "Parachutistes & Commandos",
    historique: "Célèbre chant de marche des troupes aéroportées et d'infanterie.",
    paroles: `Marie-Dominique, oh ! ma jolie,
Quand je reviendrai du régiment,
Nous ferons une belle folie
Et nous danserons gaiement !`
  },
  {
    titre: "Ô Légionnaire",
    categorie: "Légion Étrangère",
    historique: "Chant hommage au soldat de la Légion Étrangère.",
    paroles: `Ô Légionnaire, soldat sans nom,
Tu as choisi pour seule patrie
L'honneur sacré de ton fanion
Et le drapeau de la Légion !`
  },
  {
    titre: "Quand on a une fille dans l'cuir",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel humoristique de cavalerie et de bivouac.",
    paroles: `Quand on a une fille dans l'cuir,
On n'a pas peur des longs trajets,
On fait chanter les étriers
Pour le plaisir de la servir !`
  },
  {
    titre: "Souvenir qui passe",
    categorie: "Tradition & Cavalerie",
    historique: "Chant mélancolique évoquant les années passées sous les drapeaux et la camaraderie.",
    paroles: `C'est un souvenir qui passe
Au son lointain du clairon,
Le temps jamais n'efface
Les amitiés de garnison.`
  },
  {
    titre: "Valse du Bataillon de Choc",
    categorie: "Parachutistes & Commandos",
    historique: "Chant de tradition du Bataillon de Choc, mêlant rythme de valse et esprit commando.",
    paroles: `Tournez, valsez les gars du Choc,
Solides et droits comme un roc !
Après l'assaut et le combat,
La valse entraîne tous nos pas !`
  },
  {
    titre: "Verdun ! On ne passe pas",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Chant composé en 1916 par Jack Cazol et René Mercier lors de l'héroïque résistance de Verdun.",
    paroles: `On les aura ! C'est le cri de victoire
Que nos héros jettent à l'horizon.
Verdun la grande, auréolée de gloire,
A fait reculer l'invasion !

Refrain :
Halte-là ! On ne passe pas !
Voilà le cri que pousse la France entière :
Halte-là ! On ne passe pas !
Car nos Poilus sont là !`
  },
  {
    titre: "Véronica",
    categorie: "Légion Étrangère",
    historique: "Chant de marche très populaire dans les unités de la Légion Étrangère.",
    paroles: `Véronica, oh ! Véronica,
Le régiment s'en va là-bas !
Mais dans mon cœur je garde ton image,
Véronica, donne-moi du courage !`
  }
];

// =========================================================================
// 2. ARME DES TRANSMISSIONS & 42ème RT
// =========================================================================
const TRANSMISSIONS_DATA = [
  {
    titre: "De Claude Chappe au système R.I.T.A.",
    sousTitre: "Historique de l'Arme des Transmissions",
    contenu: `
      <p>L'histoire des transmissions militaires françaises prend racine en <strong>1793</strong> avec l'invention du télégraphe optique aérien par <strong>Claude Chappe</strong>. Pour la première fois, le commandement peut transmettre des ordres à plusieurs centaines de kilomètres en quelques heures.</p>
      <p>Rattachés au Génie au XIXe siècle (sapeurs-télégraphistes), les transmetteurs jouent un rôle décisif durant la Première Guerre mondiale grâce à la télégraphie sans fil (T.S.F.) développée par le général Ferrié.</p>
      <p>L'<strong>Arme des Transmissions</strong> acquiert son autonomie officielle le <strong>1er juin 1942</strong> en Afrique du Nord. Elle n'a cessé depuis d'innover, notamment avec le déploiement du Réseau Intégré des Transmissions Automatiques (<strong>R.I.T.A.</strong>), offrant aux forces terrestres un réseau maillé, mobile et sécurisé.</p>
    `
  },
  {
    titre: "Le 42ème Régiment de Transmissions",
    sousTitre: "Traditions, missions et théâtres d'opérations",
    contenu: `
      <p>Héritier des unités de transmissions des Forces Françaises en Allemagne (FFA), le <strong>42ème Régiment de Transmissions</strong> a assuré l'appui au commandement des grandes unités mécanisées et blindées.</p>
      <p>Ses compagnies de centre de transmissions et de faisceaux hertziens ont été engagées sur de nombreux théâtres d'opérations extérieures (Liban, ex-Yougoslavie, Afrique) pour garantir en permanence la liaison du commandement.</p>
    `
  }
];

// =========================================================================
// 3. LIVRE DE PROMOTION EAT 93/12 (LT LAYOT-HILLAN)
// =========================================================================
const PROMO_DATA = [
  {
    titre: "Parrain de Promotion : Lieutenant Layot-Hillan",
    sousTitre: "École d'Application des Transmissions (Montargis) — Promotion EOR 93/12",
    contenu: `
      <p>La promotion EOR 93/12 de l'École d'Application des Transmissions de Montargis a choisi pour parrain le <strong>Lieutenant Layot-Hillan</strong>, officier des transmissions mort pour la France, incarnant l'abnégation, la compétence technique et le sens du devoir.</p>
    `
  },
  {
    titre: "La vie de promotion : Chambres paires et impaires",
    sousTitre: "Souvenirs des Élèves Officiers de Réserve à Montargis",
    contenu: `
      <p>Entre cours de procédures radio, chiffre, topographie, ordre serré et inspection des chambres avant le rassemblement du matin, la rivalité amicale entre les chambres paires et impaires a forgé une solidarité durable au sein de la brigade.</p>
    `
  },
  {
    titre: "Le Camp du Ruchard & Raid et Marches",
    sousTitre: "Récits de terrain — EOR L. Gaud",
    contenu: `
      <p><strong>Le Camp du Ruchard :</strong> Passage obligé en Touraine pour l'aguerrissement : tirs, combat de section, nuits sous la tente individuelle et marches de nuit sous la pluie.</p>
      <p><strong>Constat d'étape & Raid et marches :</strong> Lorsque les kilomètres s'accumulent et que le sac pèse sur les épaules, entonner les chants de tradition permet à toute la section de retrouver le rythme et le moral jusqu'à l'arrivée.</p>
    `
  }
];

// =========================================================================
// 4. HUMOUR & TRADITIONS MILITAIRES
// =========================================================================
const HUMOUR_DATA = [
  {
    titre: "L'Art de la Correspondance Militaire",
    sousTitre: "Petit lexique de traduction réglementaire",
    contenu: `
      <p><strong>« J'ai l'honneur de vous rendre compte... »</strong> : Un incident vient de se produire, mais je n'y suis pour rien.</p>
      <p><strong>« La question est à l'étude »</strong> : Nous avons égaré le dossier.</p>
      <p><strong>« La question fait l'objet d'un examen approfondi »</strong> : Nous le cherchons toujours.</p>
      <p><strong>« Il convient de rappeler que... »</strong> : Vous n'avez pas lu ma note précédente.</p>
      <p><strong>« Je vous serais obligé de bien vouloir... »</strong> : Exécution immédiate.</p>
    `
  },
  {
    titre: "La Poussière & Le Bal des Lieutenants",
    sousTitre: "Folklore des écoles d'application et des régiments",
    contenu: `
      <p><strong>Définition réglementaire de la poussière :</strong> Corps solide, impalpable et invisible qui tombe du ciel par temps sec, se transforme instantanément en boue par temps humide, et n'apparaît jamais que lors de l'inspection du commandant d'unité.</p>
      <p><strong>Plans de carrière & Le Bal des Lieutenants :</strong> Textes humoristiques de tradition célébrant les joies du service, la solde du sous-lieutenant et les traditions de corps.</p>
    `
  }
];

// =========================================================================
// 5. GLOSSAIRE MILITAIRE (GAMMAARAFGATP)
// =========================================================================
const GLOSSAIRE_DATA = [
  { sigle: "A.A.", definition: "Armée de l'Air" },
  { sigle: "A.B.C.", definition: "Arme Blindée Cavalerie" },
  { sigle: "A.E.O.", definition: "Adjoint Élève Officier" },
  { sigle: "A.L.A.T.", definition: "Aviation Légère de l'Armée de Terre" },
  { sigle: "A.M.X.", definition: "Ateliers de Construction d'Issy-les-Moulineaux (blindés)" },
  { sigle: "A.P.L.", definition: "Aide Personnalisée au Logement / Autorisation de Permission" },
  { sigle: "B.A.", definition: "Base Aérienne" },
  { sigle: "B.C.A.", definition: "Bataillon de Chasseurs Alpins" },
  { sigle: "B.C.P.", definition: "Bataillon de Chasseurs à Pied / Bataillon de Commandement et des Services" },
  { sigle: "B.E.", definition: "Brevet Élémentaire" },
  { sigle: "B.I.M.A.", definition: "Bataillon d'Infanterie de Marine" },
  { sigle: "B.L.I.", definition: "Bataillon de Livraison par Air" },
  { sigle: "B.M.P.", definition: "Brevet Militaire Professionnel" },
  { sigle: "B.O.", definition: "Bulletin Officiel" },
  { sigle: "B.P.", definition: "Brevet Parachutiste" },
  { sigle: "B.S.", definition: "Brevet Supérieur" },
  { sigle: "C.A.", definition: "Corps d'Armée" },
  { sigle: "C.A.T.", definition: "Certificat d'Aptitude Technique" },
  { sigle: "C.C.S.", definition: "Compagnie de Commandement et des Services" },
  { sigle: "C.D.U.", definition: "Commandant d'Unité" },
  { sigle: "C.E.A.", definition: "Compagnie d'Éclairage et d'Appui" },
  { sigle: "C.E.M.A.", definition: "Chef d'État-Major des Armées" },
  { sigle: "C.E.M.A.T.", definition: "Chef d'État-Major de l'Armée de Terre" },
  { sigle: "C.F.A.", definition: "Commandement de la Force d'Action" },
  { sigle: "C.G.", definition: "Commandement du Génie" },
  { sigle: "C.I.", definition: "Centre d'Instruction" },
  { sigle: "C.M.E.", definition: "Certificat Militaire Élémentaire" },
  { sigle: "C.N.E.C.", definition: "Centre National d'Entraînement Commando (Mont-Louis)" },
  { sigle: "C.O.", definition: "Centre Opérationnel" },
  { sigle: "C.P.", definition: "Chef de Peloton / Commandant de Place" },
  { sigle: "C.R.", definition: "Compte Rendu" },
  { sigle: "C.S.N.", definition: "Centre du Service National" },
  { sigle: "C.T.1 / C.T.2", definition: "Certificat Technique du 1er / 2ème degré" },
  { sigle: "D.A.T.", definition: "Défense Aérienne du Territoire" },
  { sigle: "D.B.", definition: "Division Blindée" },
  { sigle: "D.C.A.", definition: "Défense Contre Avions" },
  { sigle: "D.G.A.", definition: "Délégation Générale pour l'Armement" },
  { sigle: "D.I.", definition: "Division d'Infanterie" },
  { sigle: "D.L.B.", definition: "Division Légère Blindée" },
  { sigle: "D.O.T.", definition: "Défense Opérationnelle du Territoire" },
  { sigle: "D.P.", definition: "Division Parachutiste" },
  { sigle: "E.A.A.", definition: "École de l'Arme Blindée Cavalerie (Saumur)" },
  { sigle: "E.A.G.", definition: "École d'Application du Génie (Angers)" },
  { sigle: "E.A.I.", definition: "École d'Application de l'Infanterie (Montpellier)" },
  { sigle: "E.A.T.", definition: "École d'Application des Transmissions (Montargis)" },
  { sigle: "E.M.", definition: "État-Major" },
  { sigle: "E.M.I.A.", definition: "École Militaire Interarmes (Coëtquidan)" },
  { sigle: "E.N.S.O.A.", definition: "École Nationale des Sous-Officiers d'Active (Saint-Maixent)" },
  { sigle: "E.O.A.", definition: "Élève Officier d'Active" },
  { sigle: "E.O.R.", definition: "Élève Officier de Réserve" },
  { sigle: "E.S.M.", definition: "École Spéciale Militaire de Saint-Cyr" },
  { sigle: "E.T.A.P.", definition: "École des Troupes Aéroportées (Pau)" },
  { sigle: "E.V.A.T.", definition: "Engagé Volontaire de l'Armée de Terre" },
  { sigle: "F.A.M.A.S.", definition: "Fusil d'Assaut de la Manufacture d'Armes de Saint-Étienne" },
  { sigle: "F.A.R.", definition: "Force d'Action Rapide" },
  { sigle: "F.F.A.", definition: "Forces Françaises en Allemagne" },
  { sigle: "F.F.C.S.A.", definition: "Forces Françaises et Élément Civil Stationnés en Allemagne" },
  { sigle: "F.H.", definition: "Faisceau Hertzien" },
  { sigle: "F.I.N.U.L.", definition: "Force Intérimaire des Nations Unies au Liban" },
  { sigle: "F.M.", definition: "Fusil-Mitrailleur / Modulation de Fréquence" },
  { sigle: "G.A.", definition: "Groupe d'Artillerie" },
  { sigle: "G.A.M.M.A.A.R.A.F.G.A.T.P.", definition: "Glossaire Abrégé des Mots Militaires, Abréviations, Acronymes et sigles Réglementaires" },
  { sigle: "G.C.P.", definition: "Groupement des Commandos Parachutistes" },
  { sigle: "G.I.G.N.", definition: "Groupe d'Intervention de la Gendarmerie Nationale" },
  { sigle: "G.M.R.", definition: "Groupement des Moyens Régionaux" },
  { sigle: "G.Q.G.", definition: "Grand Quartier Général" },
  { sigle: "H.F.", definition: "Haute Fréquence" },
  { sigle: "I.G.", definition: "Inspection Générale" },
  { sigle: "I.S.T.", definition: "Instruction Sur le Tir" },
  { sigle: "J.A.P.D.", definition: "Journée d'Appel de Préparation à la Défense" },
  { sigle: "L.E.", definition: "Légion Étrangère" },
  { sigle: "L.R.A.C.", definition: "Lance-Roquettes Antichar" },
  { sigle: "M.A.S.", definition: "Manufacture d'Armes de Saint-Étienne" },
  { sigle: "M.A.T.", definition: "Manufacture d'Armes de Tulle / Matériel" },
  { sigle: "M.D.N.", definition: "Ministère de la Défense Nationale" },
  { sigle: "M.O.", definition: "Maintien de l'Ordre" },
  { sigle: "N.B.C.", definition: "Nucléaire, Biologique, Chimique" },
  { sigle: "O.A.", definition: "Officier d'Active / Observateur d'Artillerie" },
  { sigle: "O.N.U.", definition: "Organisation des Nations Unies" },
  { sigle: "O.P.E.X.", definition: "Opérations Extérieures" },
  { sigle: "O.R.", definition: "Officier de Réserve" },
  { sigle: "O.R.S.A.", definition: "Officier de Réserve en Situation d'Activité" },
  { sigle: "O.S.", definition: "Ordre Serré" },
  { sigle: "O.T.A.N.", definition: "Organisation du Traité de l'Atlantique Nord" },
  { sigle: "P.A.", definition: "Pistolet Automatique / Point d'Appui" },
  { sigle: "P.C.", definition: "Poste de Commandement" },
  { sigle: "P.C.A.", definition: "Poste de Commandement Avancé" },
  { sigle: "P.C.R.", definition: "Poste de Commandement Régimentaire" },
  { sigle: "P.E.G.", definition: "Peloton d'Élèves Gradés" },
  { sigle: "P.E.O.R.", definition: "Peloton d'Élèves Officiers de Réserve" },
  { sigle: "P.M.", definition: "Pistolet-Mitrailleur / Préparation Militaire" },
  { sigle: "P.M.S.", definition: "Préparation Militaire Supérieure" },
  { sigle: "P.O.", definition: "Parcours d'Obstacles" },
  { sigle: "Q.G.", definition: "Quartier Général" },
  { sigle: "R.A.", definition: "Régiment d'Artillerie" },
  { sigle: "R.A.M.A.", definition: "Régiment d'Artillerie de Marine" },
  { sigle: "R.C.", definition: "Régiment de Cuirassiers" },
  { sigle: "R.C.P.", definition: "Régiment de Chasseurs Parachutistes" },
  { sigle: "R.D.", definition: "Régiment de Dragons" },
  { sigle: "R.E.C.", definition: "Régiment Étranger de Cavalerie" },
  { sigle: "R.E.G.", definition: "Régiment Étranger de Génie" },
  { sigle: "R.E.I.", definition: "Régiment Étranger d'Infanterie" },
  { sigle: "R.E.P.", definition: "Régiment Étranger de Parachutistes" },
  { sigle: "R.G.", definition: "Régiment du Génie / Renseignements Généraux" },
  { sigle: "R.H.", definition: "Régiment de Hussards" },
  { sigle: "R.H.P.", definition: "Régiment de Hussards Parachutistes" },
  { sigle: "R.I.", definition: "Régiment d'Infanterie" },
  { sigle: "R.I.C.M.", definition: "Régiment d'Infanterie Chars de Marine" },
  { sigle: "R.I.M.A.", definition: "Régiment d'Infanterie de Marine" },
  { sigle: "R.I.T.A.", definition: "Réseau Intégré des Transmissions Automatiques" },
  { sigle: "R.M.", definition: "Région Militaire" },
  { sigle: "R.M.L.E.", definition: "Régiment de Marche de la Légion Étrangère" },
  { sigle: "R.P.I.M.A.", definition: "Régiment de Parachutistes d'Infanterie de Marine" },
  { sigle: "R.T.", definition: "Régiment de Transmissions" },
  { sigle: "S.A.S.", definition: "Special Air Service / Section d'Administration et de Soutien" },
  { sigle: "S.D.I.", definition: "Sous-Direction de l'Instruction" },
  { sigle: "S.E.C.", definition: "Section" },
  { sigle: "S.G.A.", definition: "Secrétariat Général pour l'Administration" },
  { sigle: "S.I.R.P.A.", definition: "Service d'Information et de Relations Publiques des Armées" },
  { sigle: "S.M.", definition: "Service Militaire / Sous-Marins" },
  { sigle: "S.N.", definition: "Service National" },
  { sigle: "S.O.A.", definition: "Sous-Officier d'Active" },
  { sigle: "S.O.R.", definition: "Sous-Officier de Réserve" },
  { sigle: "T.A.P.", definition: "Troupes Aéroportées" },
  { sigle: "T.C.", definition: "Train de Combat" },
  { sigle: "T.D.M.", definition: "Troupes de Marine" },
  { sigle: "T.I.G.", definition: "Travaux d'Intérêt Général" },
  { sigle: "T.O.E.", definition: "Théâtres d'Opérations Extérieures" },
  { sigle: "T.P.", definition: "Tireur de Précision" },
  { sigle: "T.R.", definition: "Train Régimentaire" },
  { sigle: "T.S.F.", definition: "Télégraphie Sans Fil" },
  { sigle: "U.E.O.", definition: "Union de l'Europe Occidentale" },
  { sigle: "U.H.F.", definition: "Ultra Haute Fréquence" },
  { sigle: "V.A.B.", definition: "Véhicule de l'Avant Blindé" },
  { sigle: "V.B.L.", definition: "Véhicule Blindé Léger" },
  { sigle: "V.H.F.", definition: "Très Haute Fréquence (Very High Frequency)" },
  { sigle: "V.L.R.A.", definition: "Véhicule Léger de Reconnaissance et d'Appui" },
  { sigle: "V.L.T.T.", definition: "Véhicule Léger Tout-Terrain (Peugeot P4)" },
  { sigle: "V.S.L.", definition: "Volontaire Service Long" },
  { sigle: "Z.D.", definition: "Zone de Défense" },
  { sigle: "Z.M.S.", definition: "Zone Militaire Sensible" },
  { sigle: "Z.O.", definition: "Zone d'Opérations" },
  { sigle: "Z.S.", definition: "Zone de Saut (parachutistes)" }
];
