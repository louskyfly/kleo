/* ============================================================
   Habiter les littoraux — contenu du carnet
   Les questions du cours de 6eC (2026-2027) sont conservées.
   Les documents textuels sont retapés pour rester lisibles ;
   les cartes et photographies renvoient au document du manuel.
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
      docGroups: [
        { id: 'a', title: 'Documents 1 à 4', label: 'Busan, un littoral dynamique', ids: ['b1', 'b2', 'b3', 'b4', 'b1-key', 'b1-vocab'] },
        { id: 'b', title: 'Documents 5 à 7', label: 'Busan, un espace fragile', ids: ['b5', 'b6', 'b6-vocab', 'b7'] }
      ],
      docs: [
        {
          id: 'b1',
          num: '1',
          title: 'Kwan raconte',
          kind: 'quote',
          text: 'Je suis pêcheur à Busan. Comme de nombreux habitants, j’habite à côté du port. Notre ville est encerclée par les montagnes, et la place manque. Le port s’étire sur une bande étroite de l’est vers l’ouest ; où de nombreuses activités portuaires et industrielles s’y concentrent. Notre ville attire également des touristes pour ses plages, ses sources d’eau chaudes, ses réserves naturelles et des événements tels que le célèbre festival international de cinéma qui a lieu chaque automne.',
          source: 'D’après french.visitkorea.or.kr'
        },
        {
          id: 'b2',
          num: '2',
          title: 'Le port de Busan',
          kind: 'image',
          image: 'img/busan-doc2.jpg?v=2',
          fullPage: 'img/page-04.jpg',
          fit: 'cover',
          caption: 'Carte du port et des aménagements de Busan.',
          source: 'Carte du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b3',
          num: '3',
          title: 'Un espace densément occupé',
          kind: 'image',
          image: 'img/busan-doc3.jpg?v=2',
          fullPage: 'img/page-04.jpg',
          fit: 'cover',
          caption: 'Le littoral de Busan concentre de plus en plus les humains et leurs activités.',
          source: 'Photographie du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b4',
          num: '4',
          title: 'Production et exportation de voitures Renault à Busan (2011)',
          kind: 'image',
          image: 'img/busan-doc4.jpg?v=2',
          fullPage: 'img/page-04.jpg',
          fit: 'cover',
          caption: 'L’usine de Busan de Renault produit environ 300 000 véhicules par an, exportés par cargo dans le monde entier. L’usine est construite sur un terre-plein à l’ouest de Busan.',
          source: 'Photographie et texte du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b1-key',
          num: 'Repères',
          title: 'Chiffres clés de Busan',
          kind: 'key',
          figures: [
            { value: '3,6 M', label: 'habitants', note: '2e ville de Corée du Sud' },
            { value: '760 km²', label: 'superficie' },
            { value: '4 730', label: 'hab./km²', note: 'Corée du Sud : 492 hab./km²' },
            { value: '6e', label: 'port mondial', note: 'pour les conteneurs' }
          ],
          source: 'Chiffres clés du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b1-vocab',
          num: 'Mots',
          title: 'Conteneur et littoral industrialo-portuaire',
          kind: 'vocab',
          terms: [
            { term: 'Conteneur', def: 'Grande caisse métallique utilisée pour transporter des marchandises diverses (objets de la vie de tous les jours, produits alimentaires…).' },
            { term: 'Littoral industrialo-portuaire', def: 'Littoral qui concentre des activités portuaires et industrielles.' }
          ],
          source: 'Vocabulaire du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b5',
          num: '5',
          title: 'Des autoroutes aériennes encombrées',
          kind: 'text',
          text: 'La route circulaire qui relie les différents terminaux, notamment l’ancien et le nouveau port, est régulièrement bloquée par les camions du port et les voitures des habitants de la ville.',
          fullPage: 'img/page-07.jpg',
          source: 'Texte du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b6',
          num: '6',
          title: 'Conflits d’usage et solutions possibles',
          kind: 'text',
          text: 'La croissance très rapide du port (le trafic double en moyenne tous les 5 ans) entraîne des nuisances pour les habitants de Busan.\n\nLa cohabitation des fonctions portuaires et urbaines dans un espace réduit est de plus en plus difficile : les habitants se plaignent des embouteillages, de la pollution atmosphérique et du bruit. Pourtant, la baie de Busan se prête bien à l’accueil des navires, mais son utilisation pour l’installation de terminaux modernes se révèle difficile : l’endroit le plus favorable se situerait au fond de la baie, mais s’y trouvent déjà les installations les plus anciennes. Les échanges de conteneurs d’un terminal à l’autre nécessitent donc de passer par une route circulaire, qui est aussi une voie urbaine.\n\nÀ terme, la ville portuaire de Busan est menacée d’asphyxie. Face à ce risque, les autorités coréennes ont défini des projets de grande ampleur, notamment la création d’un nouveau port dans une zone non résidentielle. Ce nouveau port se doit d’être efficace d’un point de vue économique, mais aussi respectueux de l’environnement.',
          fullPage: 'img/page-07.jpg',
          source: 'D’après A. Frémont et C. Ducruet, L’Espace géographique, et le rapport de l’OCDE, Impacts environnementaux de la navigation internationale, 2010.'
        },
        {
          id: 'b6-vocab',
          num: 'Mots',
          title: 'Conflit d’usage et terminal',
          kind: 'vocab',
          terms: [
            { term: 'Conflit d’usage', def: 'Opposition entre différents usagers d’un même lieu, au sujet des ressources naturelles ou de l’utilisation de cet espace.' },
            { term: 'Terminal', def: 'Installation aménagée pour le chargement et le déchargement des marchandises (conteneurs, matières premières, hydrocarbures…).' }
          ],
          source: 'Vocabulaire du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'b7',
          num: '7',
          title: 'Le nouveau port de Busan, un grand projet d’aménagement (2016)',
          kind: 'image',
          image: 'img/busan-doc7.jpg',
          fullPage: 'img/page-07.jpg',
          fit: 'cover',
          caption: 'À 25 km de l’ancien port devenu trop petit, le nouveau port de Busan est construit sur un terre-plein artificiel. Aujourd’hui, 23 des 45 nouveaux terminaux à conteneurs prévus pour 2020 sont ouverts.',
          source: 'Photographie, texte et schéma du manuel d’histoire-géographie 6e, Nathan 2016'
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
          placeholder: 'Explique ce qui attire : relief, port, emplois, transports, activités…'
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
      docGroups: [
        { id: 'a', title: 'Documents 1 à 4', label: 'L’île Maurice, un littoral attractif', ids: ['m1', 'm2', 'm3', 'm4', 'm1-key'] },
        { id: 'b', title: 'Documents 5 à 8', label: 'L’île Maurice, un littoral fragile', ids: ['m5', 'm5-vocab', 'm6', 'm7', 'm8'] }
      ],
      docs: [
        {
          id: 'm1',
          num: '1',
          title: 'Nicole raconte…',
          kind: 'quote',
          text: 'Dans les années 1980, lorsque le gouvernement mauricien orienta l’avenir économique de l’île Maurice sur le tourisme de masse, Grand Baie n’était encore qu’un petit village côtier. Aujourd’hui, c’est devenu un espace pour se baigner, faire du shopping, mais aussi séjourner. De prestigieux hôtels construits en bordure de mer ont privatisé les plages pour les touristes et ont offert des prestations luxueuses. Toute cette économie à destination des étrangers profite aujourd’hui aussi aux Mauriciens avec des créations d’emplois.\n\nGrand Baie, c’est d’abord un paysage magnifique (sans doute moins qu’avant) où viennent se réfugier les dauphins. C’est un site exceptionnel pour la pratique de la plongée sous-marine. C’est enfin un port de plaisance d’où partent tous les catamarans et les voiliers pour les îles du Nord, qui attirent la curiosité de nombreux touristes.',
          source: 'Nicole, 35 ans, travaille dans un hôtel de Grand Baie · D’après blog-ile-maurice.com, 2016'
        },
        {
          id: 'm2',
          num: '2',
          title: 'L’île Maurice, un littoral habité et transformé',
          kind: 'image',
          image: 'img/maurice-doc2.jpg',
          fullPage: 'img/page-09.jpg',
          fit: 'cover',
          caption: 'Carte de l’organisation de l’espace littoral mauricien.',
          source: 'Carte du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'm3',
          num: '3',
          title: 'Le complexe hôtelier de Paradise Cove (2014)',
          kind: 'image',
          image: 'img/maurice-doc3.jpg',
          fullPage: 'img/page-09.jpg',
          fit: 'cover',
          caption: 'Cet hôtel est situé à Calodyne, sur la côte ouest.',
          source: 'Photographie du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'm4',
          num: '4',
          title: 'Des pêcheurs inquiets',
          kind: 'text',
          text: 'Les pêcheurs de la région de Calodyne s’inquiètent de la poursuite des travaux dans le lagon en vue de la construction de l’hôtel « Les Créoles ». Ils affirment que le comblement de la mer et le dragage de sable dans cette zone nuisent à leurs activités. Stéphano, un des pêcheurs, fait remarquer que de nombreux pêcheurs aux casiers viennent ramasser des algues à l’endroit où se trouvent les travaux. « C’est aussi un lieu où les poissons viennent pondre. »\n\nLes pêcheurs ne sont pas contre la construction de l’hôtel, « mais le développement ne doit pas se faire au détriment des autres », laisse entendre son président. « A-t-on pensé à l’impact que ces travaux auront sur l’activité des pêcheurs ? »',
          fullPage: 'img/page-09.jpg',
          source: 'Le Mauricien, 27 mars 2012 · prélèvement des matières (roche, sable…) au fond de la mer.'
        },
        {
          id: 'm1-key',
          num: 'Repères',
          title: 'Chiffres clés de l’île Maurice',
          kind: 'key',
          figures: [
            { value: '1,2 M', label: 'habitants' },
            { value: '1 865 km²', label: 'superficie' },
            { value: '643', label: 'hab./km²' },
            { value: '1 M+', label: 'touristes', note: 'en 2015' }
          ],
          source: 'Chiffres clés du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'm5',
          num: '5',
          title: 'Un littoral menacé par le changement climatique',
          kind: 'text',
          text: 'Le ministère de l’Environnement souligne que les impacts liés au changement climatique se font déjà sentir à Maurice, notant notamment une hausse accélérée du niveau de la mer de 5,4 mm par an, l’aggravation de l’érosion côtière, l’augmentation de phénomènes climatiques extrêmes (cyclones, tempêtes…).\n\nSuite aux marées de tempête ou à la montée du niveau de la mer du fait des inondations, les éléments suivants sont identifiés à risque : 19 à 30 km² de terres agricoles, 5 à 70 km² d’endroits bâtis, 2,4 à 3 km d’autoroutes, 8 à 19 km de routes principales et 68 à 109 km de routes secondaires.',
          fullPage: 'img/page-11.jpg',
          source: '« COP21 – Changement climatique : les enjeux pour Maurice », Le Mauricien, 2 décembre 2015.'
        },
        {
          id: 'm5-vocab',
          num: 'Mots',
          title: 'Érosion côtière et tourisme durable',
          kind: 'vocab',
          terms: [
            { term: 'Érosion côtière (ou littorale)', def: 'Destruction des terres en contact avec la mer par des phénomènes naturels (vagues, courants, vents) et/ou d’origine humaine (construction, aménagements). L’érosion côtière se traduit par un recul du littoral.' },
            { term: 'Tourisme durable', def: 'Tourisme qui respecte et met en valeur les ressources naturelles d’un territoire.' }
          ],
          source: 'Vocabulaire du manuel d’histoire-géographie 6e, Nathan 2016'
        },
        {
          id: 'm6',
          num: '6',
          title: 'Reconstitution de la mangrove littorale (2014)',
          kind: 'image',
          image: 'img/maurice-doc6.jpg',
          fullPage: 'img/page-11.jpg',
          fit: 'contain',
          caption: 'Certains villages côtiers sont l’objet de fortes houles et de raz-de-marée en raison du changement climatique. Pour protéger le littoral, il est nécessaire de reconstituer la mangrove : c’est ce que font les habitants de Grand Sable et Quatre Sœurs.',
          source: 'Photographie du manuel d’histoire-géographie 6e, Nathan 2016 · INFO : la mangrove est une forêt adaptée au milieu marin qui se développe sur les littoraux tropicaux. Elle peut atteindre 8 mètres de hauteur, accueille une faune très riche et protège les littoraux contre les inondations et l’érosion.'
        },
        {
          id: 'm7',
          num: '7',
          title: 'Des mesures pour un tourisme durable',
          kind: 'measures',
          measures: [
            { num: '1', title: 'Tourisme et accessibilité', text: 'Favoriser l’accès aux vacances pour tous en développant l’accessibilité des aménagements touristiques (hôtels, plages…).' },
            { num: '2', title: 'Tourisme et environnement', text: 'Soutenir le développement des offres touristiques liées aux déplacements moins polluants (cyclotourisme, randonnée).' },
            { num: '3', title: 'Tourisme et économie', text: 'Maintenir et développer l’emploi touristique local, soutenir la création d’entreprises touristiques qui utilisent les ressources locales et respectent les principes du développement durable, créer une bourse nationale pour les projets innovants valorisant le patrimoine local.' }
          ],
          fullPage: 'img/page-11.jpg',
          source: 'D’après Mauritius Travel Guide, 2016.'
        },
        {
          id: 'm8',
          num: '8',
          title: 'Grand Baie, un village transformé par le tourisme',
          kind: 'text',
          text: 'Grand Baie est l’exemple même du petit village de pêcheurs et d’agriculteurs que rien ne prédisposait à devenir cette vitrine du tourisme mauricien, si ce n’est sans doute cette baie magnifique qui, dès la fin du XIXe siècle, a su charmer la bourgeoisie locale en quête de lieu de vacances. Or, en une quarantaine d’années, le tourisme a bouleversé et reconstruit cet espace, transformant son économie, ses paysages, les modes de vie de sa population et ses mentalités. Cette évolution se traduit par une urbanisation rapide et incontrôlée, grignotant ainsi l’espace intérieur.',
          fullPage: 'img/page-11.jpg',
          source: 'D’après J.-M. Jauze, « Grand Baie (île Maurice) : côte jardin, côte à vendre ? », Cybergeo : revue européenne de géographie en ligne, février 2016.'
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
          placeholder: 'Appuie-toi sur le conflit d’usage décrit dans le document.'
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
          placeholder: 'Relève les mesures et les actions des habitants.'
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
