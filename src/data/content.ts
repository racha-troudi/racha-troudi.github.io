export const identity = {
  name: 'Racha Troudi',
  github: 'https://github.com/racha-troudi',
  linkedin: 'https://www.linkedin.com/in/racha-troudi/',
};

export const skills = [
  { title: 'Systèmes d’exploitation', level: 'Linux · Bash', icon: '$_', items: 'C · Unix · processus · tubes anonymes', example: 'Créer un processus avec fork, y lancer un programme avec exec et vérifier son état de sortie avec waitpid. Relier deux commandes avec pipe et dup2, puis fermer les descripteurs inutilisés pour que le lecteur détecte la fin du flux.' },
  { title: 'Programmation fonctionnelle', level: 'OCaml', icon: 'λ', items: 'OCaml · types algébriques · filtrage par motifs', example: 'Représenter une expression par un arbre et la simplifier récursivement en traitant chaque forme par filtrage de motifs. Utiliser List.fold_left pour accumuler un résultat au fil d’une liste.' },
  { title: 'Algorithmique des graphes', level: 'Théorie des graphes', icon: 'G', items: 'BFS · DFS · Dijkstra', example: 'Choisir BFS pour minimiser le nombre d’arêtes ou Dijkstra pour minimiser le coût total lorsque les poids sont positifs ou nuls. Utiliser DFS pour détecter les cycles dans un graphe orienté.' },
  { title: 'Développement logiciel', level: 'Java · Architecture', icon: 'Java', items: 'Java · POO · AWT/Swing · Maven', example: 'Séparer la logique métier de l’interface graphique, définir les responsabilités des classes et tester les comportements de chaque module.' },
  { title: 'Programmation en C', level: 'Mémoire · Pointeurs', icon: 'C', items: 'C · Linux · Bash · Makefile · mémoire', example: 'Représenter une arborescence et parcourir ses nœuds avec des pointeurs.' },
  { title: 'Optimisation du code', level: 'Analyse de complexité', icon: '∀', items: 'Python · structures de données · temps et mémoire', example: 'Repérer les calculs redondants et comparer le coût des solutions en temps et en mémoire. Pour parcourir un graphe peu dense, privilégier les listes d’adjacence afin d’éviter de lire une matrice presque vide.' },
  { title: 'Réseaux et sécurité', level: 'Infrastructure · Sécurité', icon: 'IP', items: 'TCP/IP · adressage · VLAN · routage · commutation', example: 'Découper un réseau en sous-réseaux IP, isoler les flux avec des VLAN et vérifier les chemins de routage. Identifier les risques liés aux échanges et les mesures de protection adaptées.' },
  { title: 'Développement web et bases de données', level: 'Interfaces · SQL', icon: 'SQL', items: 'HTML · CSS · JavaScript · PHP · SQL', example: 'Créer des sites adaptatifs en HTML et CSS, puis ajouter des interactions en JavaScript. Modéliser une base relationnelle, relier les tables par des clés étrangères et combiner leurs données avec des jointures SQL.' },
  { title: 'Gestion de projet agile', level: 'Qualité logicielle · CI/CD', icon: 'Git', items: 'Git · GitLab · GitHub Actions · JUnit · Mockito · JaCoCo · Checkstyle', example: 'Prioriser le backlog selon les besoins, planifier les itérations et organiser les revues de code. Automatiser la compilation, les tests unitaires et la mesure de couverture avec GitHub Actions.' },
];

export const projects = [
  { slug: 'attack-on-worms', title: 'Attack On Worms', category: 'Java', label: 'Simulation 2D', mark: '↗', summary: 'Un jeu d’artillerie où simulation physique, règles et interfaces évoluent ensemble.', context: 'Projet universitaire collectif en Java. Deux équipes jouent à tour de rôle avec des projectiles et un inventaire partagé.', architecture: 'Le modèle gère les équipes et les tours. dyn4j simule les interactions physiques. Les interfaces Swing et terminal s’appuient sur les contrôleurs.', challenge: 'Synchroniser la simulation et les règles avec l’affichage. La séparation du modèle, des contrôleurs et des vues permet de tester les comportements indépendamment.', features: ['Trajectoires et collisions', 'Inventaire et dégâts', 'Sauvegarde locale', 'Interfaces graphique et textuelle'], quality: 'Compilation Java 21, 299 tests locaux réussis et workflow GitHub Actions vérifié.' },
  {
    slug: 'skyjo',
    title: 'Skyjo',
    category: 'Java',
    label: 'Modélisation de jeu',
    mark: '▦',
    summary: 'Affrontez des adversaires automatisés à trois niveaux de difficulté. Au niveau avancé, ils évaluent les coups possibles à partir des cartes visibles et des probabilités liées aux cartes cachées.',
    context: 'Projet collectif en Java où joueurs humains et IA peuvent jouer dans la même partie.',
    architecture: 'Le patron Stratégie sépare les décisions des joueurs des règles du jeu. L’interface PlayerStrategy permet de changer de niveau d’IA sans modifier le modèle. TurnManager gère les étapes du tour, dont le choix entre pioche et défausse.',
    challenge: 'Décider avec une information partielle. L’IA avancée estime la valeur des cartes cachées à partir des cartes restantes pour évaluer un remplacement. Elle tient aussi compte des colonnes à compléter et du risque de donner une carte utile au joueur suivant.',
    features: ['Parties avec des joueurs humains et des IA', 'Modes classique et action', 'Scores et manches', 'Interfaces graphique et textuelle'],
    quality: 'Compilation Java 21, 157 tests locaux réussis et workflow GitHub Actions vérifié.',
  },
  { slug: 'chama', title: 'Mini-Bash · ChaMa', category: 'C', label: 'Programmation système', mark: '$', summary: 'Simuler une arborescence en mémoire et interpréter les commandes d’un fichier.', context: 'Projet collectif réalisé dans le cadre du cours de langage C de L2.', architecture: 'La lecture du fichier de commandes, leur interprétation et les opérations sur l’arborescence sont réparties entre modules C. Des pointeurs relient les structures de données.', challenge: 'Maintenir une arborescence cohérente au fil des opérations. Le projet distingue les commandes reconnues, leurs arguments et la gestion des erreurs.', features: ['Navigation avec ls, cd et pwd', 'Création avec mkdir et touch', 'Manipulation avec rm, cp et mv', 'Recherche et affichage avec find et print'], quality: 'Compilation GCC, scénario fourni et test de la commande echo exécutés avec succès en CI.' },
  { slug: 'guide-des-adresses', title: 'Guide des meilleures adresses', category: 'Collaboration', label: 'Projet de promotion', mark: '⌘', summary: 'Construire un guide partagé et intégrer les contributions d’une promotion.', context: 'Mini-projet collaboratif mené à l’échelle de la promotion.', architecture: 'Le travail s’organise entre le dépôt commun, les forks des contributeurs et les branches dédiées. Les merge requests servent à relire les changements.', challenge: 'Coordonner des contributions parallèles. Le backlog permet de répartir les tâches et la revue des modifications aide à harmoniser les contenus avant leur intégration.', features: ['Forks et branches de travail', 'Priorisation du backlog', 'Merge requests et relecture', 'Retour réflexif sur la collaboration'], quality: 'Étude de cas consacrée au processus de contribution et de coordination.' },
];

const proof = 'https://www.credly.com/badges/';
export const badges = [
  { title: 'CCNA: Introduction to Networks', date: '5 mars 2026', iso: '2026-03-05', kind: 'Attestation de formation', summary: 'Adressage IP, connectivité et architectures réseau.', image: '/badges/badge-0.webp', proof: proof + '83bca263-2a9c-4053-8515-4b4163a517a6/public_url' },
  { title: 'CCNA: Switching, Routing, and Wireless Essentials', date: '11 mars 2026', iso: '2026-03-11', kind: 'Attestation de formation', summary: 'Commutation, routage, VLAN et réseaux sans fil.', image: '/badges/badge-1.webp', proof: proof + '80344048-dd06-4edd-83dd-76d91f8f91a8/public_url' },
  { title: 'Cisco Networking Academy Learn-A-Thon 2026', date: '1er mai 2026', iso: '2026-05-01', kind: 'Badge de participation', summary: 'Participation à un événement de formation Learn-A-Thon.', image: '/badges/badge-2.webp', proof: proof + '3db38e55-2e8f-4108-ac85-10a2534004de' },
  { title: 'Introduction to Cybersecurity', date: '5 mars 2026', iso: '2026-03-05', kind: 'Attestation de formation', summary: 'Fondamentaux de la cybersécurité et sécurité réseau.', image: '/badges/badge-3.webp', proof: proof + 'b85a18a9-6a50-4765-8986-877b1408716d/public_url' },
];


export const skyjoStrategies = [
  { title: 'Simple', description: 'Compare la carte disponible aux cartes visibles de sa grille. Si la carte obtenue améliore une case révélée, elle la remplace. Sinon, l’IA révèle une carte cachée.' },
  { title: 'Intermédiaire', description: 'Compare plusieurs emplacements selon le gain en points et cherche à compléter des colonnes de cartes identiques.' },
  { title: 'Avancée', description: 'Estime la valeur des cartes cachées à partir de la distribution des cartes restantes. Elle évalue le gain espéré d’un remplacement et vérifie si sa défausse peut aider le prochain joueur à compléter une colonne.' },
];
