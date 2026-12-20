// =========================================================================
// 1. LISTE DES CHANTS MILITAIRES
// Pour ajouter un chant : copiez un bloc { titre: "...", ... }, à la suite.
// =========================================================================
const CHANTS_DATA = [
  {
    titre: "Adieu Bel-Abbès",
    categorie: "Légion Étrangère",
    historique: "Chant traditionnel de la Légion Étrangère évoquant le départ de Sidi-Bel-Abbès, maison mère de la Légion en Algérie jusqu'en 1962.",
    paroles: `Adieu Bel-Abbès, adieu nos amours,
Nous partons demain pour toujours !
Adieu les filles, adieu le vin blanc,
Nous partons pour le régiment...`
  },
  {
    titre: "Chant du 1er R.E.C.",
    categorie: "Légion Étrangère",
    historique: "Chant de tradition du 1er Régiment Étranger de Cavalerie (Royal Étranger).",
    paroles: `Combien de fois sur la piste sauvage,
Sous le soleil ou sous l'ouragan,
Nous avons vu passer avec courage
Les cavaliers du Premier Régiment...`
  },
  {
    titre: "Chant du 3ème R.E.I.",
    categorie: "Légion Étrangère",
    historique: "Marche du 3ème Régiment Étranger d'Infanterie, héritier du RMLE.",
    paroles: `Debout les gars du Troisième Étranger,
Voici l'instant de montrer votre ardeur !
Pour la Légion il faut tout affronter,
Marchons toujours au chemin de l'honneur...`
  },
  {
    titre: "Debout, les paras !",
    categorie: "Parachutistes & Commandos",
    historique: "Chant emblématique des troupes aéroportées françaises.",
    paroles: `Debout les paras, le clairon a sonné,
La nuit s'achève et l'aube va briller.
Prenez vos sacs, ajustez vos harnais,
L'avion attend, nous sommes tous parés...`
  },
  {
    titre: "Futur O.A.",
    categorie: "Tradition & Cavalerie",
    historique: "Chant d'élèves officiers d'active (Saint-Cyr / écoles d'armes).",
    paroles: `Toi qui veux devenir un jour
Un brillant officier d'active,
Écoute bien ce chant d'amour
Avant que l'épreuve n'arrive...`
  },
  {
    titre: "La Blanche Hermine",
    categorie: "Historique & Révolution",
    historique: "Chant composé par Gilles Servat, repris dans les traditions militaires bretonnes.",
    paroles: `J'ai rencontré ce matin devant la haie de mon champ
Une troupe de marins, d'ouvriers, de paysans.
Où allez-vous camarades avec vos fusils chargés ?
Nous tendrons des embuscades, viens rejoindre notre armée...`
  },
  {
    titre: "La Madelon",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Célèbre chanson de 1914 (paroles de Louis Bousquet, musique de Camille Robert), hymne officieux des Poilus.",
    paroles: `Pour le repos, le plaisir du militaire,
Il est là-bas à deux pas de la forêt
Une maison aux murs tout couverts de lierre
« Aux Tourlourous » c'est le nom du cabaret...`
  },
  {
    titre: "Le Boudin",
    categorie: "Légion Étrangère",
    historique: "Marche officielle de la Légion Étrangère (1863).",
    paroles: `Tiens, voilà du boudin, voilà du boudin, voilà du boudin,
Pour les Alsaciens, les Suisses et les Lorrains.
Pour les Belges y'en a plus, pour les Belges y'en a plus,
Ce sont des tireurs au cul...`
  },
  {
    titre: "Le Chant du Départ",
    categorie: "Historique & Révolution",
    historique: "Chant révolutionnaire de 1794 (paroles de Marie-Joseph Chénier, musique d'Étienne Nicolas Méhul), hymne officiel du Premier Empire.",
    paroles: `La victoire en chantant nous ouvre la barrière,
La Liberté guide nos pas.
Et du Nord au Midi la trompette guerrière
A sonné l'heure des combats...`
  },
  {
    titre: "Le Fromage",
    categorie: "Paillard & Bivouac",
    historique: "Chant traditionnel de bivouac et de salle de garde.",
    paroles: `Le fromage de Hollande,
Mesdames, il est bien bon !
Quand il est fait de commande
À la mode de chez nous...`
  },
  {
    titre: "Le Régiment de Sambre-et-Meuse",
    categorie: "Historique & Révolution",
    historique: "Marche composée en 1870 par Robert Planquette sur des paroles de Paul Cézano.",
    paroles: `Tous ces fiers enfants de la Gaule
Allaient sans trêve et sans repos,
Avec leur fusil sur l'épaule,
Courage au cœur et sac au dos...`
  },
  {
    titre: "Verdun ! On ne passe pas",
    categorie: "Guerre 14-18 & Poilus",
    historique: "Chant composé en 1916 lors de la bataille de Verdun.",
    paroles: `On les aura ! C'est le cri de victoire
Que nos héros jettent à l'horizon.
Verdun la grande, auréolée de gloire,
A fait reculer l'invasion...`
  }
  // <-- Collez ici les autres chants de vos fichiers .htm sur le même modèle !
];

// =========================================================================
// 2. ARME DES TRANSMISSIONS & 42ème RT
// =========================================================================
const TRANSMISSIONS_DATA = [
  {
    titre: "Historique de l'Arme des Transmissions",
    sousTitre: "De Claude Chappe au système R.I.T.A.",
    contenu: `
      <p>L'histoire des transmissions militaires remonte à l'invention du télégraphe aérien par <strong>Claude Chappe</strong> en 1793, permettant d'acheminer les dépêches des armées en quelques heures.</p>
      <p>De la télégraphie optique et électrique du XIXe siècle aux sapeurs-télégraphistes du Génie durant la Grande Guerre, l'Arme des Transmissions acquiert son autonomie le <strong>1er juin 1942</strong> en Afrique du Nord.</p>
      <p>Elle s'est illustrée par la modernisation constante des réseaux tactiques et stratégiques, notamment avec le déploiement du Réseau Intégré des Transmissions Automatiques (<strong>R.I.T.A.</strong>).</p>
    `
  },
  {
    titre: "Le 42ème Régiment de Transmissions",
    sousTitre: "Traditions, missions et devise",
    contenu: `
      <p>Héritier des unités de transmissions des Forces Françaises en Allemagne (FFA), le <strong>42ème Régiment de Transmissions</strong> a assuré pendant des décennies l'appui au commandement des grandes unités.</p>
      <p>Ses transmetteurs ont servi avec honneur sur tous les théâtres d'opérations extérieures (Liban, ex-Yougoslavie, Afrique) pour garantir la liaison permanente du commandement.</p>
    `
  }
];

// =========================================================================
// 3. LIVRE DE PROMOTION EAT 93/12 (LT LAYOT-HILLAN)
// =========================================================================
const PROMO_DATA = [
  {
    titre: "Parrain de Promotion : Lieutenant Layot-Hillan",
    sousTitre: "École d'Application des Transmissions (Montargis) — Promotion 93/12",
    contenu: `
      <p>La promotion EOR 93/12 de l'École d'Application des Transmissions de Montargis a choisi pour parrain le <strong>Lieutenant Layot-Hillan</strong>, exemple de dévouement et d'esprit de corps dans l'Arme des Transmissions.</p>
    `
  },
  {
    titre: "Récits de promotion : Le Camp du Ruchard & Raid et Marches",
    sousTitre: "Souvenirs des Élèves Officiers de Réserve (EOR L. Gaud)",
    contenu: `
      <p><strong>Le Camp du Ruchard :</strong> Entre les manœuvres nocturnes dans la boue de Touraine, les marches topographiques et la cohésion des chambres paires et impaires, le passage au Ruchard reste le creuset de la promotion.</p>
      <p><strong>Raid et marches :</strong> Kilomètre après kilomètre, sac au dos, le chant militaire rythmait le pas pour surmonter la fatigue et souder les sections.</p>
    `
  }
];

// =========================================================================
// 4. HUMOUR & TRADITIONS MILITAIRES
// =========================================================================
const HUMOUR_DATA = [
  {
    titre: "L'Art de la Correspondance Militaire",
    sousTitre: "Traduction officielle des formules réglementaires",
    contenu: `
      <p><strong>« J'ai l'honneur de vous rendre compte... »</strong> : Quelque chose vient de casser, mais ce n'est pas de ma faute.</p>
      <p><strong>« La question est à l'étude »</strong> : Nous avons perdu le dossier.</p>
      <p><strong>« La question fait l'objet d'un examen approfondi »</strong> : Nous le cherchons encore.</p>
      <p><strong>« Il convient de rappeler que... »</strong> : Vous auriez dû lire la note précédente.</p>
    `
  },
  {
    titre: "La Poussière & Le Bal des Lieutenants",
    sousTitre: "Folklore des écoles et des régiments",
    contenu: `
      <p>Recueil des textes humoristiques de tradition : la définition réglementaire de la poussière (qui tombe du ciel par temps sec et se transforme en boue par temps humide), les plans de carrière comparés et les chants du Bal des Lieutenants.</p>
    `
  }
];

// =========================================================================
// 5. GLOSSAIRE MILITAIRE (GAMMAARAFGATP)
// =========================================================================
const GLOSSAIRE_DATA = [
  { sigle: "C.A.T.", definition: "Certificat d'Aptitude Technique" },
  { sigle: "C.T.1 / C.T.2", definition: "Certificat Technique du 1er / 2ème degré" },
  { sigle: "E.A.T.", definition: "École d'Application des Transmissions (Montargis)" },
  { sigle: "E.O.R.", definition: "Élève Officier de Réserve" },
  { sigle: "F.F.A.", definition: "Forces Françaises en Allemagne" },
  { sigle: "G.A.T.P.", definition: "Groupement d'Aviation des Troupes de Protection / Glossaire des Abréviations" },
  { sigle: "P.C.", definition: "Poste de Commandement" },
  { sigle: "R.I.T.A.", definition: "Réseau Intégré des Transmissions Automatiques" },
  { sigle: "R.T.", definition: "Régiment de Transmissions" },
  { sigle: "T.O.E.", definition: "Théâtres d'Opérations Extérieures" }
];
