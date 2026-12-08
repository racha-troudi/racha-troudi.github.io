type Project = {
  title: string;
  discipline: string;
  description: string;
  topics: string[];
  motif: 'grid' | 'terrain' | 'terminal';
};

export const projects: Project[] = [
  {
    title: 'Skyjo',
    discipline: 'Programmation orientée objet',
    description: 'Un jeu de cartes en Java avec des modes classique et action. Les stratégies de jeu permettent de faire jouer des adversaires automatisés à différents niveaux.',
    topics: ['Java', 'Maven', 'JUnit'],
    motif: 'grid',
  },
  {
    title: 'Attack On Worms',
    discipline: 'Simulation et interfaces',
    description: 'Un jeu d’artillerie 2D au tour par tour. Il combine simulation de trajectoires, gestion des équipes et interfaces graphique et textuelle.',
    topics: ['Java', 'dyn4j', 'JUnit'],
    motif: 'terrain',
  },
  {
    title: 'Mini-Bash · ChaMa',
    discipline: 'Programmation système',
    description: 'Un simulateur d’arborescence en C. Il lit des commandes depuis un fichier et les applique à une représentation des fichiers et des dossiers.',
    topics: ['C', 'GCC', 'Make'],
    motif: 'terminal',
  },
];
