/* Mission London — données du voyage
   Sources : « Mission London – Carnet de voyage » (version finale du 20/12/2026)
   et « Les cartes du Capitaine ».
   Heures : heure de Londres, sauf tz:'BE' (heure belge = Londres + 1 h). */

const TRIP = {
  title: 'Mission London',
  dates: '26 → 31 décembre 2026',
  // Départ de Spa : 26/12 à 04:45 heure belge
  start: { date: '2026-12-26', t: '04:45', tz: 'BE' },
  end: { date: '2026-12-31', t: '23:59', tz: 'BE' },
  family: [
    { e: '👨', n: 'Papa' }, { e: '👩', n: 'Maman' },
    { e: '🎨', n: 'Agathe', a: 17 }, { e: '🎧', n: 'Anouck', a: 15 }, { e: '⚡', n: 'Charlie', a: 10 }
  ],
  base: {
    address: 'Bradley Road, Upper Norwood, SE19 3NT',
    text: 'Notre camp de base : chaque matin, 20 min à pied jusqu’à West Norwood, puis ~22 min de train jusqu’à Victoria.'
  },

  days: [
    {
      n: 1, date: '2026-12-26', short: 'Sam 26', label: 'Samedi 26 décembre', color: '#3a6ea5', emoji: '🏡',
      title: 'Welcome to London !', subtitle: 'La route, Folkestone & l’installation', captain: null,
      intro: 'Grand départ de Spa ! Shuttle à Calais, déjeuner face à la mer à Folkestone, puis cap sur la maison d’Helen. C’est Boxing Day : aucun train ne roule à Londres, mais nous, on est en voiture. Après-midi tranquille : les dinosaures de Crystal Palace, les courses, et premier dîner à la maison.',
      trains: 'Boxing Day : pas de train (on roule)',
      steps: [
        { t: '04:45', tz: 'BE', title: 'Départ de Spa 🇧🇪', text: '<b>Heure belge.</b> Environ 3h30 de route jusqu’au terminal Eurotunnel de Coquelles (Calais). Pause pipi prévue en route.', tr: [['car', '~3h30', 'Spa → Eurotunnel Calais (Coquelles)']] },
        { t: '08:30', tz: 'BE', title: 'Enregistrement Eurotunnel', text: '<b>Heure belge.</b> Check-in puis contrôles des passeports français <b>et</b> anglais, tous à Calais. Passeports et confirmation ETA à portée de main.' },
        { t: '09:29', tz: 'BE', title: 'Shuttle Calais → Folkestone', resa: 'eurotunnel-aller', text: '<b>Heure belge.</b> 35 min sous la Manche, on reste dans la voiture. Arrivée vers <b>9h05 heure anglaise</b>.', tr: [['car', 'Shuttle 35 min', 'Calais → Folkestone']] },
        { t: '09:20', title: 'Balade sur le port de Folkestone', text: '<b>Désormais en heure anglaise.</b> 10 min de route jusqu’au port. Parking au Harbour Arm (la jetée), avec une passerelle jusqu’au restaurant. On se dégourdit les jambes au bord de l’eau.', tr: [['car', '10 min', 'terminal → Folkestone Harbour']] },
        { t: '10:45', title: '🍴 Déjeuner chez Rocksalt', resa: 'rocksalt', text: '4-5 Fishmarket, Folkestone CT19 6AA (tél. <a href="tel:+441303212070">01303 212070</a>). Poisson du jour pêché sous la terrasse et vue sur le port. Un vrai premier repas anglais !' },
        { t: '12:15', title: 'Route vers la maison', text: 'Environ 1h30 par la M20. Le 26, peu de trafic.', tr: [['car', '~1h30', 'Folkestone → Bradley Road, SE19 3NT']] },
        { t: '13:45', title: 'Arrivée chez Helen', text: 'Bradley Road, Upper Norwood (SE19 3NT). On décharge, on choisit les chambres.' },
        { t: '14:30', title: '🦕 Les dinosaures de Crystal Palace Park', text: 'Des sculptures grandeur nature installées en <b>1854</b>, parmi les toutes premières au monde ! Gratuit. Quelques minutes en voiture (parking payant du parc). Il fait nuit vers 16h (coucher du soleil 15h57).', tr: [['car', '~5 min', '→ Crystal Palace Park']] },
        { t: '15:45', title: '🛒 Courses au supermarché', text: 'Petits-déjeuners, goûters et deux dîners à la maison (ce soir et le 30). Le 26, Tesco, Sainsbury’s, Asda et Morrisons sont en général ouverts jusqu’à 18h. Aldi, Waitrose et M&S sont fermés.' },
        { t: '17:00', title: 'Briefing de la famille 🗺️', text: 'Installer <b>Citymapper</b> ou <b>TfL Go</b>, vérifier les cartes sans contact, présenter les capitaines de route de chaque jour.' },
        { t: '19:00', title: '🍴 Dîner à la maison', text: 'Premier dîner tous ensemble chez Helen. Au lit tôt : demain, on part à 8h !' }
      ],
      defi: 'Qui repère en premier un bus rouge à deux étages ? Le gagnant choisit le dessert du soir.',
      tips: [
        'En arrivant en Angleterre, <b>reculez vos montres d’1 heure</b> !',
        'La voiture doit être <b>enregistrée ULEZ</b> chez TfL avant d’entrer dans Londres (amende £160 sinon).',
        'Le 26, les supermarchés ferment tôt (souvent 18h) : courses <b>avant 17h30</b>.'
      ]
    },

    {
      n: 2, date: '2026-12-27', short: 'Dim 27', label: 'Dimanche 27 décembre', color: '#d62b2b', emoji: '🎡',
      title: 'Big Ben, la grande roue et la Tamise', subtitle: 'Le Londres des cartes postales', captain: 'Anouck',
      intro: 'La journée la plus « carte postale » : Buckingham, Big Ben, la grande roue, croisière sur la Tamise, puis le plancher de verre de Tower Bridge au coucher du soleil. Le soir, balade jusqu’à Chinatown.',
      trains: 'Horaire du dimanche',
      steps: [
        { t: '08:00', title: 'Départ de la maison', text: 'Soyez sur le quai 5 min avant le train.', tr: [['walk', '20 min', 'maison → West Norwood'], ['train', 'Train ~22 min', '→ London Victoria']] },
        { t: '09:05', title: 'Victoria → Buckingham Palace', text: 'Belle balade de 15 min à pied. Photo devant les grilles dorées et le Victoria Memorial.', tr: [['walk', '15 min', 'Victoria → Buckingham']] },
        { t: '09:50', title: 'St James’s Park', text: 'Le plus joli parc royal : écureuils peu farouches et… des <b>pélicans</b> ! Vue sur Whitehall depuis le pont du lac.' },
        { t: '10:30', title: 'Horse Guards & Downing Street', text: 'Les cavaliers de la Garde à cheval à Horse Guards. Juste après, la grille du 10 Downing Street.', tr: [['walk', '10 min', 'par Whitehall']] },
        { t: '11:00', title: 'Big Ben & Westminster Abbey', text: 'Parliament Square : Big Ben, le Parlement, l’abbaye (vue de l’extérieur). Photo culte : une cabine téléphonique rouge avec Big Ben derrière.' },
        { t: '11:30', title: 'À pied jusqu’au London Eye', text: 'On traverse le Westminster Bridge. <b>Sur place à 11h45.</b>', tr: [['walk', '10 min', 'par Westminster Bridge']] },
        { t: '12:00', title: 'London Eye', resa: 'london-eye', text: 'Rotation de 30 min, vue jusqu’à 40 km quand il fait beau.' },
        { t: '12:45', title: '🍴 Déjeuner sur la South Bank', text: 'On décide sur place : le <b>Winter Market du Southbank Centre</b> (chalets, street food, chocolat chaud) ou un <b>Sunday roast</b> dans un pub du coin. On quitte la table vers <b>13h55</b>.' },
        { t: '13:55', title: 'Retour à Westminster Pier', text: 'Sur le ponton à <b>14h10</b> : l’embarquement se fait 10 min avant le départ.', tr: [['walk', '10 min', 'retraversez le pont']] },
        { t: '14:20', title: 'Croisière Thames River Sightseeing', resa: 'bateau', text: 'Westminster → Tower Bridge, environ 40 min. On passe devant St Paul’s, le Globe de Shakespeare, The Shard et le HMS Belfast.', tr: [['boat', 'Bateau 14:20', 'Westminster Pier → Tower Bridge']] },
        { t: '15:00', title: 'Tower of London & photos', text: 'Le bateau arrive vers 15h. On a une demi-heure : la forteresse et ses douves (vue de dehors), photos du pont, toilettes.' },
        { t: '15:50', title: 'Tower Bridge Exhibition', resa: 'tower-bridge', text: 'Entrée par la tour nord-ouest (Tower Bridge Road), <b>sur place à 15h35</b>. Les passerelles à 42 m de haut et leur <b>plancher en verre</b>… pile au coucher du soleil (15h57) ! Puis les salles des machines victoriennes. Comptez 1h15.' },
        { t: '17:10', title: 'Direction Trafalgar Square', tr: [['walk', '5 min', '→ Tower Hill'], ['district', 'District / Circle', 'Tower Hill → Embankment (~12 min)'], ['walk', '8 min', '→ Trafalgar Square']] },
        { t: '17:45', title: 'Trafalgar · Leicester Square · Chinatown', text: 'Le grand sapin de Trafalgar Square, offert chaque année par la Norvège. Puis Leicester Square et les lanternes de Chinatown.' },
        { t: '19:00', title: '🍴 Dîner libre à Chinatown', text: 'Pas de réservation : on se promène dans Gerrard Street et on choisit sur place, à l’envie.' },
        { t: '20:30', title: 'Retour à la maison', tr: [['piccadilly', 'Piccadilly', 'Leicester Sq → Green Park'], ['victoria', 'Victoria', '→ Victoria'], ['train', 'Train', '→ West Norwood']], note: 'Plan B sans changement : <b>bus 68</b> depuis Aldwych jusqu’à West Norwood, environ 50–60 min.' }
      ],
      defi: 'Combien de ponts le bateau passe-t-il entre Westminster et Tower Bridge ? Chacun note son pronostic avant d’embarquer.',
      defiAnswer: 'Entre Westminster Pier et Tower Bridge, le bateau passe sous environ 9 ponts : Hungerford/Golden Jubilee, Waterloo, Blackfriars (route + rail), Millennium, Southwark, Cannon Street, London Bridge… et Tower Bridge lui-même ! Le pronostic le plus proche gagne.',
      tips: [
        'Dimanche : trains Southern en horaire réduit. Regardez l’heure exacte du train la veille au soir.',
        'London Eye : être sur place à <b>11h45</b> (contrôle de sécurité).',
        'Bateau : au ponton de Westminster à <b>14h10</b>.'
      ]
    },

    {
      n: 3, date: '2026-12-28', short: 'Lun 28', label: 'Lundi 28 décembre', color: '#7b3fa0', emoji: '✨',
      title: 'Journée magique : Pixar, bulles et Winter Wonderland', subtitle: 'Wembley le jour, Hyde Park le soir', captain: 'Charlie',
      intro: 'Le 28 est férié au Royaume-Uni : transports en horaire du dimanche. Au programme, les deux expos immersives de Wembley repérées par Anouck (à 5 min à pied l’une de l’autre), puis le grand parc de Noël de Hyde Park jusqu’au soir.',
      trains: 'Férié : horaire du dimanche',
      steps: [
        { t: '08:00', title: 'Départ de la maison', text: 'Férié : moins de trains. Visez le train d’avant plutôt que celui d’après !', tr: [['walk', '20 min', 'maison → West Norwood'], ['train', 'Train ~22 min', '→ London Victoria']] },
        { t: '09:05', title: 'Cap sur Wembley', text: 'Environ 40 min depuis Victoria, changement compris.', tr: [['victoria', 'Victoria', '→ Green Park (1 arrêt)'], ['jubilee', 'Jubilee', '→ Wembley Park (~25 min)']] },
        { t: '09:45', title: 'Olympic Way & l’arche du stade', text: 'On a de la marge : photo devant le stade de Wembley, chocolat chaud.' },
        { t: '10:15', title: 'Sur place chez Mundo Pixar', text: 'Fulton Road, à 5 min de la station. On arrive 15 min avant le créneau.', tr: [['walk', '5 min', 'Olympic Way → Fulton Road']] },
        { t: '10:30', title: 'Mundo Pixar Experience', resa: 'pixar', text: 'La plus grande expo Pixar du monde : 14 univers reconstitués, des personnages grandeur nature. Comptez 1h30 à 2 h.' },
        { t: '12:30', title: '🍴 Déjeuner au Boxpark Wembley', text: 'Sur Olympic Way, à 5 min : une halle avec une vingtaine de comptoirs de street food. Chacun choisit le sien.' },
        { t: '13:45', title: 'Sur place chez Bubble Planet', text: 'Juste à côté de Pixar, 5 min à pied. Sortez les chaussettes !' },
        { t: '14:00', title: 'Bubble Planet', resa: 'bubble', text: 'Bain de bulles géant, salle des miroirs, réalité virtuelle… 1h à 1h30.' },
        { t: '15:30', title: 'Wembley → Hyde Park', text: 'Environ 45 min. On arrive vers 16h15 : temps pour une pause.', tr: [['jubilee', 'Jubilee', 'Wembley Park → Bond Street (~20 min)'], ['central', 'Central', '→ Marble Arch (1 arrêt)']] },
        { t: '17:00', title: 'Hyde Park Winter Wonderland', resa: 'ww-entree', text: '<b>Créneau de 17h, à réserver.</b> Être devant l’entrée vers 16h45. Plus de 100 manèges, la plus grande patinoire en plein air du pays, le royaume de glace, les marchés… On peut rester jusqu’à la fermeture (22h).' },
        { t: '18:30', title: '🍴 Dîner sur la foire', text: 'Saucisses bavaroises, churros, chocolat chaud… chacun pioche dans les stands.' },
        { t: '21:00', title: 'Retour à la maison', tr: [['bus', 'Bus 2', 'Marble Arch / Park Lane → West Norwood (~60 min, sans changement)']], note: 'Ou plus rapide : <b>Piccadilly</b> Hyde Park Corner → Green Park, <b>Victoria line</b> → Victoria, puis train → West Norwood.' }
      ],
      defi: 'Chez Pixar, de petites balles jaunes à étoile rouge sont cachées dans toute l’expo. Qui en trouve le plus ?',
      tips: [
        'Wembley est en zone 4 : plafond adulte <b>£12.80</b> aujourd’hui.',
        'Bubble Planet : <b>chaussettes obligatoires</b> dans la piscine de bulles !',
        'Winter Wonderland : le billet d’entrée est obligatoire (créneau d’1 h). Réservez aussi la <b>patinoire</b>. Les manèges se paient sur place en sans contact.'
      ]
    },

    {
      n: 4, date: '2026-12-29', short: 'Mar 29', label: 'Mardi 29 décembre', color: '#2a9d8f', emoji: '🦖',
      title: 'Dinosaures, Harrods & shopping', subtitle: 'Brunch, musée, Knightsbridge et fish & chips à Soho', captain: 'Agathe',
      intro: 'On part le ventre vide pour un <b>brunch</b> à South Kensington, puis le musée d’histoire naturelle avec une expérience en <b>réalité virtuelle</b>. L’après-midi, Harrods et tout le temps qu’il faut pour le shopping des filles à Knightsbridge. Le soir, fish & chips chez Poppies.',
      trains: 'Horaire normal',
      steps: [
        { t: '09:00', title: 'Départ de la maison', text: 'Sans petit-déjeuner !', tr: [['walk', '20 min', 'maison → West Norwood'], ['train', 'Train ~22 min', '→ London Victoria']] },
        { t: '09:45', title: 'Victoria → South Kensington', tr: [['district', 'District / Circle', 'Victoria → South Kensington (2 arrêts)']] },
        { t: '10:05', title: 'À pied jusqu’au brunch', text: 'Brother Marcus est juste à côté de la station.', tr: [['walk', '2 min', '→ 1-3 Pelham Street']] },
        { t: '10:15', title: '🍴 Brunch chez Brother Marcus', resa: 'brother-marcus', text: '1-3 Pelham Street, SW7 2ND (tél. <a href="tel:+442031460404">+44 20 3146 0404</a>). Brunch méditerranéen, pâtisseries maison.' },
        { t: '11:30', title: 'À pied jusqu’au musée', text: 'Par Exhibition Road ou le tunnel piéton. Sur place à 11h35.', tr: [['walk', '7 min', '→ Natural History Museum']] },
        { t: '11:45', title: 'Natural History Museum', resa: 'nhm', text: 'La baleine bleue suspendue dans le grand hall, le T. rex animé, l’escalator qui traverse un globe géant…' },
        { t: '14:15', title: '🥽 Expérience en réalité virtuelle', resa: 'vr', text: 'Dans le musée. Arrivez 10 min avant. Sortie du musée vers 15h.' },
        { t: '15:00', title: 'À pied jusqu’à Harrods', tr: [['walk', '15 min', 'par Cromwell Road / Brompton Road']] },
        { t: '15:15', title: 'Harrods', text: 'Les rayons de luxe, le royaume des jouets, la déco de Noël et les <b>Food Halls</b> pour le goûter. Prenez votre temps !' },
        { t: '16:30', title: '🛍️ Shopping à Knightsbridge', text: 'Pour les ados : <b>Brompton Road</b> et <b>Sloane Street</b>, juste à côté. Zara, Mango, & Other Stories, et le grand magasin Harvey Nichols. Environ 2 h de boutiques.' },
        { t: '18:30', title: 'Knightsbridge → Soho', tr: [['piccadilly', 'Piccadilly', 'Knightsbridge → Piccadilly Circus (3 arrêts)'], ['walk', '10 min', '→ 55 Old Compton Street']] },
        { t: '19:00', title: '🍴 Dîner chez Poppies Soho', resa: 'poppies', text: '55 Old Compton Street. Fish & chips dans un décor rétro des années 50.' },
        { t: '20:30', title: 'Retour à la maison', tr: [['walk', '8 min', '→ Piccadilly Circus'], ['piccadilly', 'Piccadilly', '→ Green Park'], ['victoria', 'Victoria', '→ Victoria'], ['train', 'Train', '→ West Norwood']] }
      ],
      defi: 'Au dîner chez Poppies : chacun mime son animal préféré du musée, les autres doivent deviner !',
      tips: [
        'Pas de petit-déjeuner à la maison : on brunche à 10h15.',
        'Réalité virtuelle à 14h15 : soyez au point de rendez-vous 10 min avant.',
        'Shopping : rendez-vous à <b>18h20</b>. ⚠️ Le guide dit « l’entrée principale de Harrods », la carte du capitaine « l’entrée de la station Knightsbridge » : choisissez-en un et dites-le à tout le monde !'
      ]
    },

    {
      n: 5, date: '2026-12-30', short: 'Mer 30', label: 'Mercredi 30 décembre', color: '#c9921b', emoji: '🎭',
      title: 'Piccadilly, Hamleys & Wicked', subtitle: 'Le West End le matin, la comédie musicale l’après-midi', captain: 'Les 3 capitaines',
      intro: 'Dernier jour complet ! Départ tôt pour profiter du West End avant la foule : Piccadilly Circus, Covent Garden, Leicester Square, Carnaby et Hamleys. L’après-midi, <b>Wicked</b> à l’Apollo Victoria. Le soir, retour à la maison pour le ménage et les valises.',
      trains: 'Horaire normal',
      steps: [
        { t: '08:00', title: 'Départ de la maison', tr: [['walk', '20 min', 'maison → West Norwood'], ['train', 'Train ~22 min', '→ London Victoria']] },
        { t: '08:55', title: 'Victoria → Piccadilly Circus', tr: [['victoria', 'Victoria', '→ Green Park (1 arrêt)'], ['piccadilly', 'Piccadilly', '→ Piccadilly Circus (1 arrêt)']] },
        { t: '09:10', title: 'Piccadilly Circus', text: 'Les écrans géants et la statue d’Éros, presque sans personne à cette heure-là. Le moment idéal pour les photos !' },
        { t: '09:30', title: 'Covent Garden', text: 'Le grand sapin de la place et les décorations sous la halle du marché, avant la foule.', tr: [['walk', '12 min', 'par Chinatown']] },
        { t: '10:05', title: 'Leicester Square : LEGO & M&M’s', text: 'Le <b>LEGO Store</b> et <b>M&M’s World</b> ouvrent leurs portes. Les enfants adorent.', tr: [['walk', '8 min', 'Covent Garden → Leicester Square']] },
        { t: '10:50', title: 'Carnaby Street & Liberty', text: 'La déco de Noël de Carnaby Street, puis Liberty, le grand magasin de style Tudor tout en bois.', tr: [['walk', '12 min', 'par Piccadilly Circus et Regent Street']] },
        { t: '11:40', title: 'Hamleys', text: '7 étages de jouets et des démonstrations partout. C’est le moment du défi à £5 !', tr: [['walk', '5 min', 'Liberty → Hamleys']] },
        { t: '12:30', title: 'Oxford Circus → Victoria', tr: [['walk', '5 min', '→ Oxford Circus'], ['victoria', 'Victoria', 'Oxford Circus → Victoria (2 arrêts)']] },
        { t: '12:45', title: '🍴 Déjeuner près de Victoria', text: 'On trouve sur place : pubs, cafés et sandwicheries autour de la gare, ou un meal deal au supermarché.' },
        { t: '14:00', title: 'Arrivée à l’Apollo Victoria', text: '17 Wilton Road, juste en face de la gare. Toilettes, fouille des sacs, on s’installe.', tr: [['walk', '3 min', '→ Apollo Victoria']] },
        { t: '14:30', title: 'Wicked 🎭', resa: 'wicked', text: 'L’histoire des sorcières du Magicien d’Oz. 2h45 avec l’entracte : fin vers 17h15.' },
        { t: '17:20', title: 'Retour, ménage & valises 🧳', text: 'La gare est à 2 minutes. Le soir, dîner à la maison, on rend la maison propre pour Helen et on boucle les valises : demain, départ à 8h !', tr: [['walk', '2 min', '→ gare Victoria'], ['train', 'Train ~22 min', '→ West Norwood'], ['walk', '20 min', '→ maison']] }
      ],
      defi: 'Budget Hamleys : chacun a £5 pour trouver le jouet le plus drôle du magasin. Le vote a lieu pendant l’entracte de Wicked !',
      tips: [
        'Les magasins ouvrent en général à 10h : on commence par ce qui se voit dehors.',
        'Déjeuner <b>près de Victoria vers 12h45</b> au plus tard. Pressés ? Un « meal deal » au supermarché.',
        'Wicked : être devant le théâtre vers <b>14h</b> (fouille des sacs). Fin vers 17h15.'
      ]
    },

    {
      n: 6, date: '2026-12-31', short: 'Jeu 31', label: 'Jeudi 31 décembre', color: '#15213d', emoji: '🚗',
      title: 'Bye bye London !', subtitle: 'Route vers Folkestone et retour à Spa', captain: null,
      intro: 'Tout est prêt depuis la veille : petit-déjeuner, on charge la voiture et on file vers le Shuttle.',
      trains: 'Départ en voiture',
      steps: [
        { t: '07:00', title: 'Petit-déjeuner & derniers sacs', text: 'On vérifie chambre par chambre (chargeurs !), photos de l’état des lieux, clés comme convenu avec Helen.' },
        { t: '08:00', title: 'Départ de chez Helen', text: 'Environ 1h30 jusqu’au terminal Eurotunnel de Folkestone par la M20. La marge couvre les bouchons du matin.', tr: [['car', '~1h30', 'Bradley Road → Eurotunnel Folkestone']] },
        { t: '10:00', title: 'Terminal Eurotunnel de Folkestone', resa: 'eurotunnel-retour', text: '<b>Heure anglaise.</b> Enregistrement, puis contrôles des passeports anglais et français côté anglais.' },
        { t: '', title: 'Shuttle → Calais → Spa', text: 'Arrivée à Calais (+1 h, heure belge), puis environ 3h30 de route jusqu’à la maison.', tr: [['car', 'Route', 'Calais → Spa']] }
      ],
      defi: 'Dans la voiture : chacun raconte son moment préféré du voyage, puis on vote pour la meilleure photo.',
      tips: [
        'Le soir du 31, le centre de Londres est bouclé pour le feu d’artifice : en partant le matin, on l’évite complètement.',
        'Photos de l’état de la maison avant de partir (échange de maisons).'
      ]
    }
  ],

  reservations: [
    { id: 'eurotunnel-aller', name: 'Eurotunnel aller', day: 1, t: '09:29', tz: 'BE', note: 'Départ de Calais (heure belge). Check-in vers 8h30.' },
    { id: 'rocksalt', name: 'Rocksalt, Folkestone', day: 1, t: '10:45', note: '4-5 Fishmarket, CT19 6AA', tel: '+441303212070', telLabel: '01303 212070' },
    { id: 'london-eye', name: 'London Eye', day: 2, t: '12:00', note: 'Sur place à 11h45 (contrôle de sécurité).' },
    { id: 'bateau', name: 'Bateau Thames River Sightseeing', day: 2, t: '14:20', note: 'Westminster Pier → Tower Bridge. Ponton à 14h10.' },
    { id: 'tower-bridge', name: 'Tower Bridge Exhibition', day: 2, t: '15:50', note: 'Entrée tour nord-ouest. Sur place à 15h35.' },
    { id: 'pixar', name: 'Mundo Pixar Experience', day: 3, t: '10:30', note: 'Fulton Road, Wembley. Sur place à 10h15.' },
    { id: 'bubble', name: 'Bubble Planet', day: 3, t: '14:00', note: 'Fulton Road, Wembley. Chaussettes !' },
    { id: 'brother-marcus', name: 'Brunch Brother Marcus', day: 4, t: '10:15', note: '1-3 Pelham Street, SW7 2ND', tel: '+442031460404', telLabel: '+44 20 3146 0404' },
    { id: 'nhm', name: 'Natural History Museum', day: 4, t: '11:45', note: 'Entrée gratuite avec créneau.' },
    { id: 'vr', name: 'Réalité virtuelle au musée', day: 4, t: '14:15', note: 'Au point de rendez-vous 10 min avant.' },
    { id: 'poppies', name: 'Poppies Soho', day: 4, t: '19:00', note: '55 Old Compton Street' },
    { id: 'wicked', name: 'Wicked, Apollo Victoria', day: 5, t: '14:30', note: 'Devant le théâtre vers 14h. Fin vers 17h15.' },
    { id: 'eurotunnel-retour', name: 'Eurotunnel retour', day: 6, t: '10:00', note: 'Présence au terminal de Folkestone (heure anglaise).' },
    { id: 'ww-entree', name: 'Hyde Park Winter Wonderland : entrée', day: 3, t: '17:00', todo: true, note: 'Créneau d’entrée d’1 h, obligatoire. On reste jusqu’à la fermeture.', url: 'https://hydeparkwinterwonderland.com' },
    { id: 'ww-patinoire', name: 'Winter Wonderland : patinoire (conseillé)', day: 3, t: '18:00', approx: true, todo: true, note: 'Créneaux qui partent vite. Il existe un forfait glace : patinoire + royaume de glace + toboggan. Manèges : sans contact sur place.', url: 'https://hydeparkwinterwonderland.com' }
  ],
  removed: 'Retirés du programme : Horizon 22 (complet), Camden, Harry Potter et Canary Wharf.',

  prep: [
    { id: 'eta', e: '🛂', title: 'Passeports + ETA', text: 'Un <b>passeport</b> et une autorisation <b>ETA</b> pour chacun, enfants compris (£20 par personne, sur l’appli officielle « UK ETA » ou gov.uk). À vérifier pour les 5 !' },
    { id: 'ulez', e: '🚗', title: 'Voiture & ULEZ', text: 'La voiture belge doit être <b>enregistrée auprès de TfL</b> (tfl.gov.uk/ulez) avant d’entrer dans le Grand Londres. Sinon, amende de £160.' },
    { id: 'prises', e: '🔌', title: 'Prises, £ & météo', text: 'Prise anglaise <b>type G</b> : 2 ou 3 adaptateurs. Carte bancaire partout. Fin décembre, 3 à 9 °C et nuit vers 16h : bonnets, gants, petit parapluie.' },
    { id: 'applis', e: '📱', title: 'Applis & billets', text: '<b>Citymapper</b> ou <b>TfL Go</b> pour les horaires en direct. Téléchargez tous les billets sur les téléphones <b>et</b> imprimez-en une copie.' }
  ],

  // ---- Cartes du Capitaine ----
  captainGuide: {
    role: [
      'Il garde la carte du jour et annonce chaque trajet : « On prend la <b>Jubilee line</b>, direction <b>Northbound</b> ! »',
      'Il trouve le bon quai en suivant la <b>couleur de la ligne</b> et la <b>direction</b>.',
      'Il coche ○ chaque station au fur et à mesure, pour savoir quand descendre.',
      'Il crie « <b>Next stop, on descend !</b> » un arrêt avant.',
      'Il choisit la bonne sortie (<b>Way out</b>).'
    ],
    signs: '<b>Northbound / Southbound</b> = vers le nord / le sud. <b>Eastbound / Westbound</b> = vers l’est / l’ouest. Pour les trains, l’écran affiche la <b>destination</b> et l’heure.',
    rules: [
      'Chacun <b>tape sa carte</b> sur le lecteur jaune en entrant ET en sortant (sauf Charlie, qui voyage gratuitement).',
      '<b>Mind the gap</b> : attention à l’espace entre le quai et la rame.',
      'Sur l’escalator, on se tient <b>à droite</b>.',
      'Si on est séparés, on <b>descend à l’arrêt suivant et on attend</b> sur le quai. Le reste de la famille revient chercher.'
    ],
    who: [
      { day: 2, name: 'Anouck' }, { day: 3, name: 'Charlie' }, { day: 4, name: 'Agathe' }, { day: 5, name: 'Les 3 capitaines' }
    ],
    kids: ['Agathe', 'Anouck', 'Charlie']
  },

  captainCards: {
    1: {
      mission: 'Sur la route : qui voit le premier panneau en anglais et le premier bus rouge ? Le soir, avec Papa, repérez sur la carte le chemin de la maison jusqu’à <b>West Norwood station</b> (≈ 20 min à pied). C’est notre « porte d’entrée » dans Londres chaque matin !',
      checks: ['Premier panneau anglais', 'Premier bus rouge', 'Chemin vers la gare']
    },
    2: {
      legs: [
        { mode: 'train', badge: 'Train 8h00', from: 'West Norwood', to: 'London Victoria', text: 'Départ de la maison à <b>8h</b>. Quai vers <b>London Victoria</b> (le centre). Descendez au <b>terminus</b> : tout le monde descend !', nb: 5, dur: '22 min', stops: ['West Norwood', 'Streatham Hill', 'Balham', 'Wandsworth Common', 'Clapham Junction', 'London Victoria'], tip: 'Dimanche : moins de trains. Sur l’écran jaune du quai, cherchez la destination « London Victoria ».' },
        { mode: 'walk', from: 'Victoria', to: 'London Eye', text: 'La grande balade royale. <b>Il faut être au London Eye à 11h45</b> (créneau de 12h).', dur: '≈ 1h30 avec les arrêts', stops: ['Victoria', 'Buckingham Palace', 'St James’s Park', 'Horse Guards', 'Big Ben', 'London Eye'], tip: 'Les pélicans de St James’s Park et les cavaliers de la Garde à Horse Guards.' },
        { mode: 'walk', from: 'London Eye', to: 'Westminster Pier', text: 'Après le déjeuner, on retraverse le Westminster Bridge. <b>Sur le ponton à 14h10.</b>', dur: '10 min', stops: ['South Bank', 'Westminster Bridge', 'Westminster Pier'], tip: 'Le ponton est au pied de Big Ben, côté Parlement.' },
        { mode: 'boat', badge: 'Bateau 14h20', from: 'Westminster Pier', to: 'Tower Bridge', text: 'Bateau « Thames River Sightseeing » direction <b>Tower Bridge</b>. On descend à Tower Bridge.', nb: 4, dur: '≈ 40 min', stops: ['Westminster', 'Embankment', 'Festival Pier', 'Bankside', 'Tower Bridge'], tip: 'Comptez les ponts sous lesquels on passe : c’est le défi du guide !' },
        { mode: 'walk', from: 'Ponton', to: 'Tower Bridge Exhibition', text: 'Photos de la Tour de Londres, puis l’entrée de Tower Bridge (tour nord-ouest). <b>Sur place à 15h35</b> (créneau 15h50).', dur: '10 min', stops: ['Ponton', 'Tower of London', 'Tower Bridge'], tip: 'L’entrée est au pied de la tour, côté Tower Bridge Road.' },
        { mode: 'district', from: 'Tower Hill', to: 'Embankment', text: 'Vers 17h10. Direction <b>Westbound</b> (vers l’ouest).', nb: 6, dur: '12 min', stops: ['Tower Hill', 'Monument', 'Cannon Street', 'Mansion House', 'Blackfriars', 'Temple', 'Embankment'], tip: 'À Embankment, sortez côté « Villiers Street / Charing Cross ».' },
        { mode: 'walk', from: 'Embankment', to: 'Chinatown', text: 'Le grand sapin de Trafalgar Square, puis Leicester Square et les lanternes de Chinatown. Dîner libre : on choisit sur place !', dur: '15 min', stops: ['Embankment', 'Trafalgar Square', 'Leicester Square', 'Chinatown'], tip: 'Le grand portail chinois de Wardour Street.' },
        { mode: 'piccadilly', from: 'Leicester Square', to: 'Green Park', text: 'Retour à la maison : direction <b>Westbound</b> (Heathrow).', nb: 2, dur: '5 min', stops: ['Leicester Square', 'Piccadilly Circus', 'Green Park'], tip: 'À Green Park, suivez les panneaux bleu clair « Victoria line ».' },
        { mode: 'victoria', from: 'Green Park', to: 'Victoria', text: 'Direction <b>Southbound</b> (Brixton). Puis le train Southern vers West Norwood.', nb: 1, dur: '2 min + 22 min de train', stops: ['Green Park', 'Victoria'], tip: 'À Victoria, montez à la gare « National Rail » et cherchez un train qui s’arrête à West Norwood.' }
      ],
      defi: 'Trouver une cabine téléphonique rouge avec Big Ben derrière, et y faire tenir toute la famille pour la photo !'
    },
    3: {
      legs: [
        { mode: 'train', badge: 'Train 8h00', from: 'West Norwood', to: 'London Victoria', text: 'Départ de la maison à <b>8h</b>. On descend au <b>terminus</b> London Victoria.', nb: 5, dur: '22 min', stops: ['West Norwood', 'Streatham Hill', 'Balham', 'Wandsworth Common', 'Clapham Junction', 'London Victoria'], tip: 'Aujourd’hui c’est férié : les trains sont moins nombreux. Regardez l’heure du prochain sur l’écran.' },
        { mode: 'victoria', from: 'Victoria', to: 'Green Park', text: 'Direction <b>Northbound</b> (Walthamstow Central). Un seul arrêt !', nb: 1, dur: '2 min', stops: ['Victoria', 'Green Park'], tip: 'À Green Park, suivez les panneaux gris « Jubilee line ».' },
        { mode: 'jubilee', from: 'Green Park', to: 'Wembley Park', text: 'Direction <b>Northbound</b> (Stanmore). Le grand voyage : 11 arrêts !', nb: 11, dur: '25 min', stops: ['Green Park', 'Bond Street', 'Baker Street', 'St John’s Wood', 'Swiss Cottage', 'Finchley Road', 'West Hampstead', 'Kilburn', 'Willesden Green', 'Dollis Hill', 'Neasden', 'Wembley Park'], tip: 'Après Finchley Road, le métro sort dehors : regardez par la fenêtre !' },
        { mode: 'walk', from: 'Wembley Park', to: 'Pixar & Bubble Planet', text: 'Olympic Way vers le stade, puis Fulton Road. <b>Pixar à 10h30</b> (sur place 10h15), déjeuner au Boxpark, <b>Bubble Planet à 14h</b> (sur place 13h45).', dur: '5 min', stops: ['Wembley Park', 'Boxpark', 'Mundo Pixar', 'Bubble Planet'], tip: 'La grande arche blanche du stade de Wembley. Tout est à 5 min à pied.' },
        { mode: 'jubilee', from: 'Wembley Park', to: 'Bond Street', text: 'Vers 15h30. Direction <b>Southbound</b> (Stratford). Retour vers le centre.', nb: 10, dur: '20 min', stops: ['Wembley Park', 'Neasden', 'Dollis Hill', 'Willesden Green', 'Kilburn', 'West Hampstead', 'Finchley Road', 'Swiss Cottage', 'St John’s Wood', 'Baker Street', 'Bond Street'], tip: 'À Bond Street, suivez les panneaux rouges « Central line ».' },
        { mode: 'central', from: 'Bond Street', to: 'Marble Arch', text: 'Direction <b>Westbound</b>. Un seul arrêt, puis Winter Wonderland : <b>entrée à 17h</b> !', nb: 1, dur: '2 min', stops: ['Bond Street', 'Marble Arch'], tip: 'Sortez vers « Hyde Park ». On est devant l’entrée vers 16h45.' },
        { mode: 'bus', badge: 'Bus 2', from: 'Marble Arch', to: 'West Norwood', text: 'Retour sans changement : bus <b>2</b> direction <b>West Norwood</b> (arrêt sur Park Lane). Montez à l’étage !', nb: 5, dur: '≈ 60 min', stops: ['Marble Arch', 'Hyde Park Corner', 'Victoria', 'Brixton', 'Tulse Hill', 'West Norwood'], tip: 'Le terminus est West Norwood. On tape sa carte en montant, pas en descendant.' }
      ],
      defi: 'Combien de stations commencent par « W » sur la Jubilee line entre Green Park et Wembley Park ?',
      defiAnswer: 'Il y en a 3 ! West Hampstead, Willesden Green et Wembley Park.'
    },
    4: {
      legs: [
        { mode: 'train', badge: 'Train 9h00', from: 'West Norwood', to: 'London Victoria', text: 'Départ de la maison à <b>9h</b>, sans petit-déjeuner ! Terminus London Victoria.', nb: 5, dur: '22 min', stops: ['West Norwood', 'Streatham Hill', 'Balham', 'Wandsworth Common', 'Clapham Junction', 'London Victoria'], tip: 'Train direction London Victoria.' },
        { mode: 'district', from: 'Victoria', to: 'South Kensington', text: 'Direction <b>Westbound</b>. 2 arrêts.', nb: 2, dur: '6 min', stops: ['Victoria', 'Sloane Square', 'South Kensington'], tip: 'Sortez côté « Pelham Street » : le brunch est juste là.' },
        { mode: 'walk', from: 'South Kensington', to: 'Natural History Museum', text: '<b>Brunch chez Brother Marcus à 10h15</b> (1-3 Pelham Street), puis le musée : <b>entrée à 11h45</b>, réalité virtuelle à 14h15.', dur: '2 min + 7 min', stops: ['South Kensington', 'Brother Marcus', 'Exhibition Road', 'Natural History Museum'], tip: 'Le grand bâtiment aux briques bleues et beiges, avec ses tours.' },
        { mode: 'walk', from: 'Natural History Museum', to: 'Harrods', text: 'Vers 15h. Par Cromwell Road puis Brompton Road.', dur: '15 min', stops: ['Natural History Museum', 'Brompton Road', 'Harrods'], tip: 'Le grand bâtiment couleur caramel avec des auvents verts.' },
        { mode: 'walk', from: 'Harrods', to: 'Knightsbridge', text: 'Shopping des filles. Rendez-vous à <b>18h20</b> à l’entrée de la station Knightsbridge.', dur: '≈ 2 h de shopping', stops: ['Harrods', 'Brompton Road', 'Harvey Nichols', 'Sloane Street', 'Knightsbridge'], tip: 'Zara, Mango, & Other Stories… et Harvey Nichols au coin.' },
        { mode: 'piccadilly', from: 'Knightsbridge', to: 'Piccadilly Circus', text: 'Vers 18h30. Direction <b>Eastbound</b> (Cockfosters). 3 arrêts.', nb: 3, dur: '8 min', stops: ['Knightsbridge', 'Hyde Park Corner', 'Green Park', 'Piccadilly Circus'], tip: 'Sortez vers « Shaftesbury Avenue » : les écrans géants sont juste là !' },
        { mode: 'walk', from: 'Piccadilly Circus', to: 'Poppies Soho', text: '<b>Dîner chez Poppies à 19h</b>, 55 Old Compton Street.', dur: '10 min', stops: ['Piccadilly Circus', 'Shaftesbury Avenue', 'Old Compton Street', 'Poppies'], tip: 'La devanture rétro des années 50.' },
        { mode: 'piccadilly', from: 'Piccadilly Circus', to: 'Green Park', text: 'Retour : direction <b>Westbound</b> (Heathrow). Un seul arrêt.', nb: 1, dur: '2 min', stops: ['Piccadilly Circus', 'Green Park'], tip: 'À Green Park, suivez les panneaux bleu clair « Victoria line ».' },
        { mode: 'victoria', from: 'Green Park', to: 'Victoria', text: 'Direction <b>Southbound</b> (Brixton). Puis le train vers West Norwood.', nb: 1, dur: '2 min + 22 min de train', stops: ['Green Park', 'Victoria'], tip: 'À Victoria, cherchez un train Southern qui s’arrête à West Norwood.' }
      ],
      defi: 'Le capitaine choisit la sortie de métro à chaque fois : regardez bien les panneaux jaunes « Way out ».'
    },
    5: {
      legs: [
        { mode: 'train', badge: 'Train 8h00', cap: 'Charlie', from: 'West Norwood', to: 'London Victoria', text: 'Départ de la maison à <b>8h</b>. Terminus London Victoria.', nb: 5, dur: '22 min', stops: ['West Norwood', 'Streatham Hill', 'Balham', 'Wandsworth Common', 'Clapham Junction', 'London Victoria'], tip: 'Train direction London Victoria.' },
        { mode: 'victoria', cap: 'Anouck', from: 'Victoria', to: 'Green Park', text: 'Direction <b>Northbound</b>. Un arrêt.', nb: 1, dur: '2 min', stops: ['Victoria', 'Green Park'], tip: 'À Green Park, suivez les panneaux bleu foncé « Piccadilly line ».' },
        { mode: 'piccadilly', cap: 'Anouck', from: 'Green Park', to: 'Piccadilly Circus', text: 'Direction <b>Eastbound</b> (Cockfosters). Un arrêt.', nb: 1, dur: '2 min', stops: ['Green Park', 'Piccadilly Circus'], tip: 'Sortez vers « Eros » : la statue est au milieu de la place.' },
        { mode: 'walk', cap: 'Agathe', from: 'Piccadilly Circus', to: 'Leicester Square', text: 'Le West End avant la foule.', dur: '≈ 1 h avec les arrêts', stops: ['Piccadilly Circus', 'Chinatown', 'Covent Garden', 'Leicester Square'], tip: 'Le grand sapin de Covent Garden, puis le LEGO Store et M&M’s World (ouverture 10h).' },
        { mode: 'walk', cap: 'Charlie', from: 'Leicester Square', to: 'Hamleys', text: 'Vers 10h50.', dur: '≈ 1h30 avec les arrêts', stops: ['Leicester Square', 'Piccadilly Circus', 'Regent Street', 'Carnaby Street', 'Liberty', 'Hamleys'], tip: 'Les illuminations de Carnaby, la façade en bois de Liberty, puis les 7 étages de Hamleys.' },
        { mode: 'victoria', cap: 'Anouck', from: 'Oxford Circus', to: 'Victoria', text: 'Vers 12h30. Direction <b>Southbound</b> (Brixton). 2 arrêts.', nb: 2, dur: '4 min', stops: ['Oxford Circus', 'Green Park', 'Victoria'], tip: 'Déjeuner près de la gare Victoria, au plus tard vers 12h45.' },
        { mode: 'walk', cap: 'Agathe', from: 'Gare Victoria', to: 'Apollo Victoria', text: '<b>Wicked à 14h30</b> : devant le théâtre vers 14h.', dur: '3 min', stops: ['Gare Victoria', 'Wilton Road', 'Apollo Victoria'], tip: 'Le théâtre est juste en face de la gare, avec l’affiche verte de Wicked.' },
        { mode: 'train', badge: 'Train', cap: 'Charlie', from: 'London Victoria', to: 'West Norwood', text: 'Vers 17h20, retour à la maison : ménage et valises !', nb: 5, dur: '22 min', stops: ['London Victoria', 'Clapham Junction', 'Wandsworth Common', 'Balham', 'Streatham Hill', 'West Norwood'], tip: 'Sur l’écran, cherchez un train Southern qui s’arrête à West Norwood.' }
      ],
      defi: 'Chaque capitaine annonce « Mind the gap ! » avec son meilleur accent anglais avant de monter dans la rame.'
    }
  },

  // ---- Infos ----
  emergency: [
    { n: '999', label: 'Urgences (police, ambulance, pompiers)', tel: '999' },
    { n: '111', label: 'Conseil médical, non urgent', tel: '111' },
    { n: '+44', label: 'Indicatif du Royaume-Uni (heure : −1 h par rapport à la Belgique)' }
  ],
  food: [
    { e: '🐟', n: 'Fish & chips', d: 'Poisson pané, frites épaisses, petits pois écrasés, vinaigre de malt' },
    { e: '🥩', n: 'Sunday roast', d: 'Le rôti du dimanche avec Yorkshire pudding et sauce gravy' },
    { e: '🍳', n: 'Full English breakfast', d: 'Œufs, bacon, saucisses, haricots à la tomate, toast' },
    { e: '🫖', n: 'Afternoon tea', d: 'Scones, clotted cream, confiture et petits sandwichs' },
    { e: '🥯', n: 'Salt beef bagel', d: 'Bagel au bœuf salé et à la moutarde, sur Brick Lane' },
    { e: '🦆', n: 'Canard laqué', d: 'La spécialité de Chinatown, avec des crêpes fines' },
    { e: '🍛', n: 'Un curry', d: 'Le plat préféré des Anglais (chicken tikka masala !)' },
    { e: '🥧', n: 'Mince pies', d: 'Les petites tartelettes de Noël aux fruits secs' },
    { e: '🍮', n: 'Sticky toffee pudding', d: 'Gâteau aux dattes et sauce caramel chaude' },
    { e: '☕', n: 'Hot chocolate', d: 'Le carburant officiel des journées d’hiver' }
  ],
  restaurants: [
    { j: 'J1', n: 'Rocksalt', q: 'Folkestone (port)', type: 'Poisson & fruits de mer', p: '£££', r: '✅ 10:45' },
    { j: 'J1', n: 'Supermarché du quartier', q: 'Près de la maison', type: 'Courses', p: '£', r: 'Non' },
    { j: 'J2', n: 'Southbank Winter Market ou pub', q: 'South Bank', type: 'Street food / Sunday roast', p: '£–££', r: 'Non' },
    { j: 'J2', n: 'Dîner libre', q: 'Chinatown', type: 'On choisit sur place', p: '££', r: 'Non' },
    { j: 'J3', n: 'Boxpark Wembley', q: 'Olympic Way', type: 'Halle street food', p: '£', r: 'Non' },
    { j: 'J3', n: 'Stands de Winter Wonderland', q: 'Hyde Park', type: 'Saucisses, churros…', p: '£–££', r: 'Non' },
    { j: 'J4', n: 'Brother Marcus', q: 'South Kensington', type: 'Brunch méditerranéen', p: '££', r: '✅ 10:15' },
    { j: 'J4', n: 'Harrods Food Halls', q: 'Knightsbridge', type: 'Goûter chic', p: '£££', r: 'Non' },
    { j: 'J4', n: 'Poppies Soho', q: 'Soho', type: 'Fish & chips', p: '££', r: '✅ 19:00' },
    { j: 'J5', n: 'Autour de la gare Victoria', q: 'Victoria', type: 'Pub, café ou meal deal', p: '£', r: 'Non' }
  ],
  foodTips: [
    { e: '🥪', t: 'Le « meal deal »', d: 'Dans les supermarchés (Tesco, Sainsbury’s, Boots) : sandwich + chips + boisson pour environ £4–5. Le pique-nique de secours parfait.' },
    { e: '🧾', t: 'L’addition', d: 'Le service (environ 12,5 %) est souvent déjà compté : regardez le ticket avant d’ajouter un pourboire.' },
    { e: '🐟', t: 'Fish & chips', d: 'On le teste chez Poppies le 29. Avec des petits pois écrasés et un trait de vinaigre de malt, comme les Anglais !' }
  ],
  budget: {
    intro: 'Pour 5 personnes, du 26 au 31 décembre, sur place. Le trajet Spa ↔ Folkestone (Shuttle, carburant) n’est pas compté. Taux de change : £1 ≈ €1,17. Prix 2026 indicatifs.',
    range: '£1612 – 2316', rangeEur: '≈ €1886 – 2710', real: '≈ £1950', realEur: '≈ €2282',
    rows: [
      ['🚇', 'Transports dans Londres', '3 tarifs adultes × 4 jours plafonnés (zone 4 le lundi) + Oyster « Young Visitor » d’Anouck. Charlie : gratuit.', '£140 – 165'],
      ['🎡', 'London Eye', '3 adultes (16 ans et +) + 2 enfants', '£139 – 164'],
      ['⛴️', 'Bateau Westminster → Tower Bridge', 'Aller simple', '£52 – 62'],
      ['🌉', 'Tower Bridge Exhibition', '2 × £18 + Agathe £13.50 + 2 × £9', '£68'],
      ['✨', 'Mundo Pixar Experience', '', '£108 – 146'],
      ['🫧', 'Bubble Planet', '', '£95 – 105'],
      ['🎄', 'Winter Wonderland : entrée', 'Créneau de 17h : plutôt tarif de pointe', '£25 – 41'],
      ['🎢', 'Winter Wonderland : patinoire & manèges', 'Selon l’appétit de chacun…', '£80 – 150'],
      ['🦕', 'Musée · dinosaures · Covent Garden', 'Gratuit (juste le parking du parc le 26)', '£5'],
      ['🛒', 'Courses (petits-déj, goûters, 2 dîners maison)', 'Supermarché près de la maison', '£120 – 180'],
      ['🐟', 'Déjeuner Rocksalt', '£26 à £40 par personne', '£130 – 200'],
      ['🥪', 'Brunch + 3 déjeuners en ville', '£12 à £20 par personne', '£240 – 400'],
      ['🍴', '3 dîners dehors', 'Chinatown, Winter Wonderland, Poppies', '£270 – 450'],
      ['☕', 'Chocolats chauds, churros & petits plaisirs', '', '£40 – 80'],
      ['🛂', 'ETA × 5', '£20 par personne, si pas encore fait', '£100']
    ],
    total: '£1612 – 2316',
    outside: [['🎭', 'Wicked (5 places)', 'déjà payé'], ['🥽', 'Réalité virtuelle au musée', 'déjà payé'], ['🛍️', 'Shopping à Knightsbridge', 'à votre convenance'], ['🎁', 'Souvenirs / argent de poche', 'à votre convenance']]
  },
  transport: {
    base: '<b>Bradley Road, SE19 3NT</b> (Upper Norwood, zone 3).<br>🚶 <b>West Norwood station</b> : ~15-20 min à pied. Trains Southern vers <b>London Victoria</b> (~22 min, via Balham et Clapham Junction). En journée, plusieurs trains par heure, moins le soir, le dimanche et les jours fériés.<br>🚗 <b>La voiture reste garée chez Helen</b> du 26 au 31 : dans le centre, stationnement rare et très cher, péage urbain et bouchons.<br>🚌 Depuis West Norwood, le <b>bus 2</b> va à Victoria, Hyde Park Corner et Marble Arch, le <b>bus 68</b> à Waterloo et Aldwych (Covent Garden). Pratique pour rentrer sans changement !',
    xmas: [['Sa 26', 'Boxing Day : pas de train (on roule)'], ['Di 27', 'Horaire du dimanche'], ['Lu 28', 'Férié : horaire dimanche'], ['Ma 29', 'Normal'], ['Me 30', 'Normal'], ['Je 31', 'Départ en voiture']],
    cost: 'Sans contact, plafond par adulte et par jour : <b>£10.50</b> en zones 1-3 (<b>£12.80</b> le jour de Wembley, zone 4).<br>Charlie : <b>gratuit</b>. Anouck : <b>-50 %</b> avec une Oyster « Young Visitor ». Agathe : tarif adulte.',
    rule: 'On part plus tôt chaque matin et on compte <b>15 min de marge</b> par trajet : pauses pipi, files d’attente, foule de Noël. Pour chaque réservation, on vise d’être sur place <b>15 min avant</b>.',
    reflexes: 'Escalators : on se tient à <b>droite</b>, on double à gauche. Dans le bus, on monte à l’avant et on tape sa carte. Le premier rang à l’étage = la meilleure visite guidée gratuite de Londres !',
    lines: 'Dans le métro, suivez la couleur de la ligne et la direction (« Northbound / Southbound »…). À chaque entrée et sortie, on tape sa carte sur le lecteur jaune, sinon on paie le tarif maximum.'
  },
  bingo: ['Bus rouge à 2 étages', 'Cabine téléphonique rouge', 'Taxi noir (black cab)', 'Garde au bonnet en poil d’ours', 'Écureuil gris', 'Pélican', 'Sapin géant', 'Un artiste de rue', 'Fish & chips', 'Pigeon de Trafalgar', 'Quelqu’un qui dit « Cheers mate »', 'Policier au casque « bobby »', 'Pluie (évidemment)', 'Le panneau « Mind the gap »', 'Une boîte aux lettres rouge', 'Un chien en manteau'],
  lexique: [['Mind the gap', 'Attention à la marche entre le quai et le train'], ['Way out', 'Sortie'], ['Queue', 'La file (les Anglais adorent faire la queue !)'], ['Cheers', 'Merci / santé'], ['Loo', 'Les toilettes'], ['Takeaway', 'À emporter'], ['Bill, please', 'L’addition, s’il vous plaît'], ['Top deck', 'Étage supérieur du bus (premier rang = meilleure place)']]
};

/* Lieux du programme pour la carte (positions approximatives, à ~100 m près).
   La maison de Helen n'est volontairement pas ici : on l'enregistre dans l'appli. */
const PLACES = [
  { day: 1, t: '14:30', e: '🦕', n: 'Dinosaures de Crystal Palace Park', lat: 51.4190, lng: -0.0670 },
  { day: 0, e: '🚆', n: 'West Norwood station', d: 'Notre « porte d’entrée » dans Londres', lat: 51.4316, lng: -0.1038 },
  { day: 0, e: '🚆', n: 'London Victoria', d: 'Gare : trains Southern + Victoria / District line', lat: 51.4952, lng: -0.1441 },
  { day: 2, t: '09:05', e: '👑', n: 'Buckingham Palace', lat: 51.5014, lng: -0.1419 },
  { day: 2, t: '09:50', e: '🦢', n: 'St James’s Park (pélicans)', lat: 51.5025, lng: -0.1348 },
  { day: 2, t: '10:30', e: '🐎', n: 'Horse Guards & Downing Street', lat: 51.5045, lng: -0.1278 },
  { day: 2, t: '11:00', e: '🕰️', n: 'Big Ben & Westminster Abbey', lat: 51.5005, lng: -0.1255 },
  { day: 2, t: '12:00', e: '🎡', n: 'London Eye', resa: true, lat: 51.5033, lng: -0.1196 },
  { day: 2, t: '12:45', e: '🍴', n: 'South Bank (Winter Market)', lat: 51.5058, lng: -0.1166 },
  { day: 2, t: '14:20', e: '⛴️', n: 'Westminster Pier (bateau)', resa: true, lat: 51.5017, lng: -0.1236 },
  { day: 2, t: '15:00', e: '🏰', n: 'Tower of London', lat: 51.5081, lng: -0.0759 },
  { day: 2, t: '15:50', e: '🌉', n: 'Tower Bridge Exhibition', resa: true, lat: 51.5055, lng: -0.0754 },
  { day: 2, t: '17:45', e: '🎄', n: 'Trafalgar Square (sapin)', lat: 51.5080, lng: -0.1281 },
  { day: 2, t: '19:00', e: '🏮', n: 'Chinatown (Gerrard Street)', lat: 51.5116, lng: -0.1312 },
  { day: 3, t: '09:45', e: '🏟️', n: 'Stade de Wembley (Olympic Way)', lat: 51.5585, lng: -0.2810 },
  { day: 3, t: '10:30', e: '✨', n: 'Mundo Pixar & Bubble Planet (Fulton Road)', resa: true, lat: 51.5598, lng: -0.2852 },
  { day: 3, t: '12:30', e: '🍴', n: 'Boxpark Wembley', lat: 51.5596, lng: -0.2826 },
  { day: 3, t: '17:00', e: '🎢', n: 'Hyde Park Winter Wonderland', resa: true, lat: 51.5068, lng: -0.1560 },
  { day: 3, t: '21:00', e: '🚌', n: 'Marble Arch (bus 2)', lat: 51.5131, lng: -0.1589 },
  { day: 4, t: '10:15', e: '🍴', n: 'Brother Marcus (brunch)', resa: true, lat: 51.4937, lng: -0.1735 },
  { day: 4, t: '11:45', e: '🦖', n: 'Natural History Museum', resa: true, lat: 51.4967, lng: -0.1764 },
  { day: 4, t: '15:15', e: '🛍️', n: 'Harrods', lat: 51.4994, lng: -0.1632 },
  { day: 4, t: '18:20', e: '📍', n: 'Knightsbridge (rendez-vous)', lat: 51.5015, lng: -0.1607 },
  { day: 4, t: '19:00', e: '🐟', n: 'Poppies Soho', resa: true, lat: 51.5131, lng: -0.1319 },
  { day: 5, t: '09:10', e: '📸', n: 'Piccadilly Circus', lat: 51.5100, lng: -0.1347 },
  { day: 5, t: '09:30', e: '🎄', n: 'Covent Garden', lat: 51.5117, lng: -0.1240 },
  { day: 5, t: '10:05', e: '🧱', n: 'Leicester Square (LEGO & M&M’s)', lat: 51.5104, lng: -0.1302 },
  { day: 5, t: '10:50', e: '🎀', n: 'Carnaby Street & Liberty', lat: 51.5135, lng: -0.1393 },
  { day: 5, t: '11:40', e: '🧸', n: 'Hamleys', lat: 51.5128, lng: -0.1404 },
  { day: 5, t: '14:30', e: '🎭', n: 'Wicked — Apollo Victoria', resa: true, lat: 51.4960, lng: -0.1426 }
];

const LINES = {
  walk: { c: '#e9e2d3', fg: '#3b3527', i: '🚶', n: 'À pied' },
  train: { c: '#1f7a3a', fg: '#fff', i: '🚆', n: 'Train Southern' },
  car: { c: '#5b6270', fg: '#fff', i: '🚗', n: 'Voiture' },
  boat: { c: '#127b80', fg: '#fff', i: '⛴️', n: 'Bateau' },
  bus: { c: '#e1251b', fg: '#fff', i: '🚌', n: 'Bus' },
  victoria: { c: '#0098d4', fg: '#fff', u: 1, n: 'Victoria line' },
  jubilee: { c: '#8f979c', fg: '#fff', u: 1, n: 'Jubilee line' },
  piccadilly: { c: '#003688', fg: '#fff', u: 1, n: 'Piccadilly line' },
  district: { c: '#00782a', fg: '#fff', u: 1, n: 'District / Circle' },
  central: { c: '#dc241f', fg: '#fff', u: 1, n: 'Central line' },
  northern: { c: '#111', fg: '#fff', u: 1, n: 'Northern line' },
  elizabeth: { c: '#6950a1', fg: '#fff', u: 1, n: 'Elizabeth line' }
};

/* Horodatage (ms UTC) d'une heure du programme.
   En décembre, Londres = UTC et la Belgique = UTC+1. */
function tripTime(date, t, tz) {
  const [y, m, d] = date.split('-').map(Number);
  const [h, mi] = (t || '00:00').split(':').map(Number);
  return Date.UTC(y, m - 1, d, h, mi) - (tz === 'BE' ? 3600000 : 0);
}

/* Liste des rappels : la veille à 20h + 30 min avant chaque réservation. */
function buildReminders() {
  const out = [];
  TRIP.days.forEach((day, i) => {
    const prev = new Date(tripTime(day.date, '00:00') - 86400000).toISOString().slice(0, 10);
    const first = day.steps.find(s => s.t);
    const resas = TRIP.reservations.filter(r => r.day === day.n);
    const isFirst = i === 0;
    const tz = isFirst ? 'BE' : 'UK';
    const firstTime = first.t.replace(':', 'h') + (first.tz === 'BE' ? ' (heure belge)' : '');
    let body = `Départ ${firstTime}.`;
    if (day.captain) body += ` Capitaine : ${day.captain}.`;
    if (resas.length) body += ` Réservations : ${resas.map(r => (r.approx ? '~' : '') + r.t.replace(':', 'h') + ' ' + r.name).join(', ')}.`;
    if (day.trains) body += ` Trains : ${day.trains}.`;
    if (day.n >= 2 && day.n <= 5) body += ' Vérifiez l’heure du train dans Citymapper.';
    out.push({
      id: `veille-${day.n}`,
      at: tripTime(prev, '20:00', tz),
      when: `${prev} 20:00${tz === 'BE' ? ' (heure belge)' : ''}`,
      title: `Demain — J${day.n} : ${day.title}`,
      body,
      kind: 'veille',
      day: day.n
    });
  });
  TRIP.reservations.forEach(r => {
    const day = TRIP.days.find(d => d.n === r.day);
    const at = tripTime(day.date, r.t, r.tz);
    out.push({
      id: `resa-${r.id}`,
      at: at - 30 * 60000,
      event: at,
      title: `Dans 30 min : ${r.name}${r.approx ? ' (vers ' : ' ('}${r.t.replace(':', 'h')}${r.tz === 'BE' ? ' heure belge' : ''})`,
      body: r.note + (r.todo ? ' — ⏳ à réserver !' : ''),
      kind: 'resa',
      day: r.day,
      resa: r.id
    });
  });
  return out.sort((a, b) => a.at - b.at);
}

if (typeof module !== 'undefined') module.exports = { TRIP, LINES, PLACES, tripTime, buildReminders };
