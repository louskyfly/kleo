/* ============================================================
   Habiter les littoraux — contenu du carnet
   Les questions et les documents reprennent le cours de 6eC
   (2026-2027) sans en modifier le fond.
   ============================================================ */
window.LittorauxData = (() => {
  'use strict';

  const meta = {
    title: 'Habiter les littoraux',
    kicker: 'Géographie · 6e · Chapitre 13',
    lede: 'Pourquoi les littoraux sont-ils aussi attractifs ?',
    level: '6e',
    duration: 60,
    source: 'Cours de 6eC · 2026-2027 · documents Nathan 2016',
    intro: 'Quatre fenêtres sur le monde pour comprendre comment les femmes et les hommes habitent, aménagent et protègent les littoraux.'
  };

  const sites = [
    {
      id: 'seattle',
      label: 'Port de Seattle',
      place: 'États-Unis · océan Pacifique',
      image: 'img/hero-seattle.jpg',
      note: 'Un grand port de commerce adossé à une métropole.'
    },
    {
      id: 'rotterdam',
      label: 'Zone industrialo-portuaire de Rotterdam',
      place: 'Pays-Bas · mer du Nord',
      image: 'img/hero-rotterdam.jpg',
      note: 'Conteneurs, industries et canaux organisent le littoral.'
    },
    {
      id: 'cancun',
      label: 'Station balnéaire de Cancún',
      place: 'Mexique · mer des Caraïbes',
      image: 'img/hero-cancun.jpg',
      note: 'Hôtels, plage et lagune : un littoral touristique aménagé.'
    },
    {
      id: 'grande-motte',
      label: 'Vue aérienne de la Grande Motte',
      place: 'France · Méditerranée',
      image: 'img/hero-grande-motte.jpg',
      note: 'Une station créée sur le littoral dans les années 1960.'
    }
  ];

  const cancunLegend = [
    { n: 1, label: 'Mer des caraïbes.' },
    { n: 2, label: 'Plage.' },
    { n: 3, label: 'Grands hôtels.' },
    { n: 4, label: 'Route.' },
    { n: 5, label: 'Lagune', detail: '(étendue d’eau séparée de la mer par une mince bande de terre).' },
    { n: 6, label: 'Centre de congrès.' }
  ];

  const parts = [
    {
      id: 'port',
      kicker: 'I',
      title: 'Habiter un littoral portuaire',
      subtitle: 'Busan, le plus grand port de Corée du Sud',
      color: 'lagoon',
      intro: 'Un littoral dense, industrialisé et aménagé pour faire circuler les hommes et les marchandises.',
      docsNote: 'Voir documents après la question 4',
      docGroups: [
        { id: 'a', title: 'Documents 1 à 4', label: 'Busan, un littoral dynamique', ids: ['b1', 'b2', 'b3', 'b4', 'b1-key', 'b1-vocab'] },
        { id: 'b', title: 'Documents 5 à 7', label: 'Busan, un espace fragile', ids: ['b5', 'b6', 'b7'] }
      ],
      docs: [
        {
          id: 'b1',
          num: '1',
          title: 'Kwan raconte',
          image: 'img/busan-doc1.jpg',
          fit: 'contain',
          caption: 'Kwan, pêcheur à Busan, décrit sa ville et le port.',
          source: 'D’après french.visitkorea.or.kr'
        },
        {
          id: 'b2',
          num: '2',
          title: 'Le port de Busan',
          image: 'img/busan-doc2.jpg',
          fit: 'cover',
          caption: 'Carte du port et des aménagements de Busan.',
          source: 'Carte du manuel'
        },
        {
          id: 'b3',
          num: '3',
          title: 'Un espace densément occupé',
          image: 'img/busan-doc3.jpg',
          fit: 'cover',
          caption: 'Le littoral de Busan concentre de plus en plus les humains et leurs activités.',
          source: 'Photographie'
        },
        {
          id: 'b4',
          num: '4',
          title: 'Production et exportation de voitures Renault à Busan (2011)',
          image: 'img/busan-doc4.jpg',
          fit: 'cover',
          caption: 'L’usine de Busan de Renault produit environ 300 000 véhicules par an, exportés par cargo dans le monde entier. L’usine est construite sur un terre-plein à l’ouest de Busan.',
          source: 'Photographie'
        },
        {
          id: 'b1-key',
          num: 'Repères',
          title: 'Chiffres clés de Busan',
          image: 'img/busan-key.jpg',
          fit: 'contain',
          caption: '3,6 millions d’habitants · 2e ville de Corée du Sud · 760 km² · 4 730 hab./km² · 6e port mondial pour les conteneurs.',
          source: 'Chiffres clés'
        },
        {
          id: 'b1-vocab',
          num: 'Mots',
          title: 'Conteneur et littoral industrialo-portuaire',
          image: 'img/busan-vocab.jpg',
          fit: 'contain',
          caption: 'Le vocabulaire pour décrire un port.',
          source: 'Vocabulaire'
        },
        {
          id: 'b5',
          num: '5',
          title: 'Des autoroutes aériennes encombrées',
          image: 'img/busan-doc5.jpg',
          fit: 'cover',
          caption: 'La route circulaire qui relie les différents terminaux est régulièrement bloquée par les camions du port et les voitures des habitants de la ville.',
          source: 'Texte du manuel'
        },
        {
          id: 'b6',
          num: '6',
          title: 'Conflits d’usage et solutions possibles',
          image: 'img/busan-doc6.jpg',
          fit: 'cover',
          caption: 'La croissance du port entre en tension avec la vie des habitants. Des solutions sont imaginées.',
          source: 'Texte du manuel'
        },
        {
          id: 'b7',
          num: '7',
          title: 'Le nouveau port de Busan, un grand projet d’aménagement (2016)',
          image: 'img/busan-doc7.jpg',
          fit: 'cover',
          caption: 'À 25 km de l’ancien port devenu trop petit, le nouveau port de Busan est construit sur un terre-plein artificiel.',
          source: 'Photographie et schéma'
        }
      ],
      questions: [
        {
          id: 'p1',
          num: 1,
          text: 'Doc 1 : Où habite Kwan (ville, continent, pays) ?',
          docs: ['b1'],
          type: 'text',
          rows: 3,
          placeholder: 'Ville, continent, pays…'
        },
        {
          id: 'p2',
          num: 2,
          text: 'Doc 1 à 3 : Relève toutes les informations qui montrent que Busan est un espace densément peuplé.',
          docs: ['b1', 'b2', 'b3'],
          type: 'text',
          rows: 5,
          placeholder: 'Relève les indices dans les documents : nombre d’habitants, densité, paysage urbain, activités…'
        },
        {
          id: 'p3',
          num: 3,
          text: 'Doc 1 à 4 : Quelles activités les habitants de Busan peuvent-ils pratiquer ?',
          docs: ['b1', 'b2', 'b3', 'b4'],
          type: 'list',
          intro: 'A Busan, les activités sont nombreuses :',
          count: 5
        },
        {
          id: 'p4',
          num: 4,
          text: 'Doc 2 à 4 : Pourquoi le littoral de Busan attire-t-il les humains et leurs activités ?',
          docs: ['b2', 'b3', 'b4'],
          type: 'text',
          rows: 7,
          placeholder: 'Explique ce qui attire : relief, port, emplois, transports, activités…',
          docGroupAfter: 'a'
        },
        {
          id: 'p5',
          num: 5,
          text: 'Doc 5 et 6 : A quelles difficultés sont confrontés les habitants du port de Busan ?',
          docs: ['b5', 'b6'],
          type: 'text',
          rows: 5,
          placeholder: 'Décris les nuisances et les tensions.'
        },
        {
          id: 'p6',
          num: 6,
          text: 'Doc 6/7 Quels aménagements et solutions sont prévus pour faire face à ces nuisances ?',
          docs: ['b6', 'b7'],
          type: 'text',
          rows: 5,
          placeholder: 'Relève les solutions imaginées ou réalisées.'
        },
        {
          id: 'p7',
          num: 7,
          text: 'Doc 7 : Comment le nouveau port de Busan est-il aménagé ?',
          docs: ['b7'],
          type: 'text',
          rows: 5,
          placeholder: 'Décris le site, les terre-pleins, les terminaux, les accès…'
        },
        {
          id: 'p8',
          num: 8,
          text: 'Une revue de géographie souhaite publier un reportage sur la vie des habitants de Busan. Ecris cet article et tu pourras illustrer également.',
          docs: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'],
          type: 'article',
          note: 'Le schéma du manuel pour t’aider à organiser ton article.',
          docGroupAfter: 'b',
          schema: [
            { label: 'Vivre dans un espace de forte densité', docs: 'Documents 1, 2, 3 et 5' },
            { label: 'Aménager et transformer l’espace', docs: 'Documents 2, 3, 5, 6 et 7' },
            { label: 'Préserver, protéger un espace menacé', docs: 'Document 6' },
            { label: 'Pratiquer des activités', docs: 'Tous les documents' }
          ]
        }
      ]
    },
    {
      id: 'tourisme',
      kicker: 'II',
      title: 'Habiter un littoral touristique',
      subtitle: 'L’exemple de l’île Maurice',
      color: 'coral',
      intro: 'Un littoral transformé par le tourisme, entre attraits, aménagements, tensions et protection.',
      docsNote: 'Voir documents après la question 4',
      docGroups: [
        { id: 'a', title: 'Documents 1 à 4', label: 'L’île Maurice, un littoral attractif', ids: ['m1', 'm2', 'm3', 'm4', 'm1-key'] },
        { id: 'b', title: 'Documents 5 à 8', label: 'L’île Maurice, un littoral fragile', ids: ['m5', 'm6', 'm7', 'm8'] }
      ],
      docs: [
        {
          id: 'm1',
          num: '1',
          title: 'Nicole raconte…',
          image: 'img/maurice-doc1.jpg',
          fit: 'contain',
          caption: 'Nicole, 35 ans, travaille dans un hôtel de Grand Baie.',
          source: 'D’après blog-ile-maurice.com, 2016'
        },
        {
          id: 'm2',
          num: '2',
          title: 'L’île Maurice, un littoral habité et transformé',
          image: 'img/maurice-doc2.jpg',
          fit: 'cover',
          caption: 'Carte de l’organisation de l’espace littoral mauricien.',
          source: 'Carte du manuel'
        },
        {
          id: 'm3',
          num: '3',
          title: 'Le complexe hôtelier de Paradise Cove (2014)',
          image: 'img/maurice-doc3.jpg',
          fit: 'cover',
          caption: 'Cet hôtel est situé à Calodyne, sur la côte ouest.',
          source: 'Photographie'
        },
        {
          id: 'm4',
          num: '4',
          title: 'Des pêcheurs inquiets',
          image: 'img/maurice-doc4.jpg',
          fit: 'contain',
          caption: 'Les pêcheurs de la région de Calodyne s’inquiètent des travaux dans le lagon.',
          source: 'Le Mauricien, 27 mars 2012'
        },
        {
          id: 'm1-key',
          num: 'Repères',
          title: 'Chiffres clés de l’île Maurice',
          image: 'img/maurice-key.jpg',
          fit: 'contain',
          caption: '1,2 million d’habitants · 1 865 km² · 643 hab./km² · plus d’1 million de touristes en 2015.',
          source: 'Chiffres clés'
        },
        {
          id: 'm5',
          num: '5',
          title: 'Un littoral menacé par le changement climatique',
          image: 'img/maurice-doc5.jpg',
          fit: 'cover',
          caption: 'Le ministère de l’Environnement souligne les impacts du changement climatique sur le littoral mauricien.',
          source: 'Le Mauricien, 2 décembre 2015'
        },
        {
          id: 'm6',
          num: '6',
          title: 'Reconstitution de la mangrove littorale (2014)',
          image: 'img/maurice-doc6.jpg',
          fit: 'cover',
          caption: 'La mangrove protège les littoraux contre les inondations et l’érosion.',
          source: 'Photographie'
        },
        {
          id: 'm7',
          num: '7',
          title: 'Des mesures pour un tourisme durable',
          image: 'img/maurice-doc7.jpg',
          fit: 'cover',
          caption: 'Trois mesures pour un tourisme plus durable à l’île Maurice.',
          source: 'D’après Mauritius Travel Guide, 2016'
        },
        {
          id: 'm8',
          num: '8',
          title: 'Grand Baie, un village transformé par le tourisme',
          image: 'img/maurice-doc8.jpg',
          fit: 'contain',
          caption: 'Grand Baie est l’exemple même du petit village de pêcheurs et d’agriculteurs transformé par le tourisme.',
          source: 'D’après J.-M. Jauze, « Grand Baie (île Maurice) : côte jardin, côte à vendre ? », 2016'
        }
      ],
      questions: [
        {
          id: 'm1q1',
          num: 1,
          text: 'Sur quelle île habite Nicole ?',
          docs: ['m1'],
          type: 'text',
          rows: 2,
          placeholder: 'Nom de l’île…'
        },
        {
          id: 'm1q2',
          num: 2,
          text: 'Doc 1 à 3 Sur quels atouts l’Ile Maurice peut-elle compter pour développer le tourisme ?',
          docs: ['m1', 'm2', 'm3'],
          type: 'text',
          rows: 5,
          placeholder: 'Climat, paysages, plages, lagon, situation, infrastructures…'
        },
        {
          id: 'm1q3',
          num: 3,
          text: 'Doc 1 à 3 : Quels sont les aménagements réalisés pour accueillir les touristes ?',
          docs: ['m1', 'm2', 'm3'],
          type: 'text',
          rows: 5,
          placeholder: 'Hôtels, routes, aéroport, ports de plaisance, zones touristiques…'
        },
        {
          id: 'm1q4',
          num: 4,
          text: 'Doc 4 : Les transformations touristiques du littoral mauricien sont-elles acceptées par tous ? Pourquoi ?',
          docs: ['m4'],
          type: 'text',
          rows: 6,
          placeholder: 'Appuie-toi sur le conflit d’usage décrit dans le document.',
          docGroupAfter: 'a'
        },
        {
          id: 'm2q5',
          num: 5,
          text: 'Doc 5 : A quelle nouvelle menace sont aujourd’hui confrontés les Mauriciens ? Quels problèmes cette menace pose-t-elle aux habitants ?',
          docs: ['m5'],
          type: 'text',
          rows: 6,
          placeholder: 'Identifie la menace, puis ses conséquences pour les habitants.'
        },
        {
          id: 'm2q6',
          num: 6,
          text: 'Doc 8 : Fais la liste des conséquences du développement touristique de Grand Baie sur la vie des habitants.',
          docs: ['m8'],
          type: 'text',
          rows: 6,
          placeholder: 'Classe les conséquences : économie, paysages, modes de vie, mentalités…'
        },
        {
          id: 'm2q7',
          num: 7,
          text: 'Doc 6 et 7 : Quelles solutions sont mises en œuvre par les habitants pour assurer un développement durable du littoral ?',
          docs: ['m6', 'm7'],
          type: 'text',
          rows: 5,
          placeholder: 'Relève les mesures et les actions des habitants.',
          docGroupAfter: 'b'
        }
      ]
    }
  ];

  const perspective = {
    id: 'monde',
    kicker: 'Mise en perspective',
    title: 'Les littoraux dans le monde',
    intro: 'À l’échelle du monde, les littoraux concentrent les populations, les activités et les tensions.',
    map: 'img/world-map.jpg',
    blankMap: 'img/blank-map.jpg',
    correctedMap: 'img/corrected-map.jpg',
    mindMap: 'img/mind-map.jpg',
    mapLegend: [
      { title: 'Des littoraux habités', items: ['Un point représente 1 million d’habitants.', 'Villes de plus de 10 millions d’habitants.', 'Pays sans littoraux ou sur une mer fermée.'] },
      { title: 'Des littoraux aménagés et menacés', items: ['Principaux littoraux industrialo-portuaires.', 'Principaux littoraux touristiques.', '15 premiers ports de marchandises.', 'Zone de surpêche.', 'Forte atteinte aux milieux naturels marins.'] }
    ],
    questions: [
      {
        id: 'w1',
        num: 1,
        text: 'Localiser Busan, l’Ile Maurice, Seattle.',
        type: 'places',
        places: [
          { id: 'w1-busan', label: 'Busan', placeholder: 'Pays, continent…' },
          { id: 'w1-maurice', label: 'L’île Maurice', placeholder: 'Pays, continent…' },
          { id: 'w1-seattle', label: 'Seattle', placeholder: 'Pays, continent…' }
        ]
      },
      {
        id: 'w2',
        num: 2,
        text: 'Relever le nom des principaux littoraux industrialo-portuaires dans le monde et indique pour chacun d’eux le continent auquel ils appartiennent.',
        type: 'text',
        rows: 6,
        placeholder: 'Port · continent…'
      },
      {
        id: 'w3',
        num: 3,
        text: 'Quelles sont les activités dominantes sur les littoraux ?',
        type: 'text',
        rows: 5,
        placeholder: 'Activités portuaires, industrielles, touristiques…'
      },
      {
        id: 'w4',
        num: 4,
        text: 'Où se situent les littoraux avec une forte atteinte aux milieux naturels (pollution) ? Comment l’expliquer ?',
        type: 'text',
        rows: 6,
        placeholder: 'Localise, puis explique les causes de cette atteinte.'
      }
    ]
  };

  const glossary = [
    { term: 'Conteneur', def: 'Grande caisse métallique utilisée pour transporter des marchandises diverses (objets de la vie de tous les jours, produits alimentaires…).' },
    { term: 'Littoral industrialo-portuaire', def: 'Littoral qui concentre des activités portuaires et industrielles.' },
    { term: 'Conflit d’usage', def: 'Opposition entre différents usagers d’un même lieu, au sujet des ressources naturelles ou de l’utilisation de cet espace.' },
    { term: 'Terminal', def: 'Installation aménagée pour le chargement et le déchargement des marchandises (conteneurs, matières premières, hydrocarbures…).' },
    { term: 'Changement ou réchauffement climatique', def: 'Modifications sur le long terme du climat.' },
    { term: 'Érosion côtière (ou littorale)', def: 'Destruction des terres en contact avec la mer par des phénomènes naturels (vagues, courants, vents) et/ou d’origine humaine (construction, aménagements). L’érosion côtière se traduit par un recul du littoral.' },
    { term: 'Tourisme durable', def: 'Tourisme qui respecte et met en valeur les ressources naturelles d’un territoire.' },
    { term: 'Mangrove', def: 'Forêt adaptée au milieu marin qui se développe sur les littoraux tropicaux. Elle peut atteindre 8 mètres de hauteur, accueille une faune très riche et protège les littoraux contre les inondations et l’érosion.' }
  ];

  const mindMap = {
    center: 'Les littoraux dans le monde',
    branches: [
      {
        title: 'Des espaces attractifs',
        items: ['60 % de la population vit sur un littoral.', 'Exploiter les ressources : pêche.', 'Faire du commerce.']
      },
      {
        title: 'Des espaces aménagés',
        items: ['Littoraux industrialo-portuaires : terre-pleins, digues, usines.', 'Littoraux touristiques : ports de plaisance, marinas, hôtels.']
      },
      {
        title: 'Des espaces menacés',
        items: ['Pollution marine.', 'Menaces sur la faune et la flore.']
      }
    ]
  };

  return { meta, sites, cancunLegend, parts, perspective, glossary, mindMap };
})();
