import { Biography, FamilyMember, Memory } from '../types';

export const biographies: Biography[] = [
  {
    id: '1',
    personName: 'Marie Durand',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    birthDate: '15 mai 1925',
    deathDate: '3 octobre 2018',
    shortDescription: 'Grand-mère au cœur d\'or, cuisinière hors pair et gardienne de notre histoire familiale.',
    isPublic: true,
    stories: 24,
    photos: 47,
    videos: 5,
    contributors: 8
  },
  {
    id: '2',
    personName: 'Jean-Claude Moreau',
    imageUrl: 'https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1351&q=80',
    birthDate: '23 septembre 1943',
    shortDescription: 'Ancien instituteur passionné d\'histoire et grand conteur d\'histoires familiales.',
    isPublic: false,
    stories: 18,
    photos: 32,
    videos: 3,
    contributors: 5
  },
  {
    id: '3',
    personName: 'Lucie Bertrand',
    imageUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    birthDate: '7 juillet 1938',
    deathDate: '12 février 2021',
    shortDescription: 'Artiste et voyageuse, elle a inspiré plusieurs générations par son esprit libre.',
    isPublic: true,
    stories: 36,
    photos: 89,
    videos: 7,
    contributors: 12
  },
  {
    id: '4',
    personName: 'Robert Petit',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    birthDate: '18 mars 1930',
    deathDate: '29 août 2015',
    shortDescription: 'Vétéran et pilier de la famille, connu pour sa générosité et ses valeurs.',
    isPublic: true,
    stories: 42,
    photos: 67,
    videos: 4,
    contributors: 9
  }
];

export const familyMembers: FamilyMember[] = [
  {
    id: '1',
    name: 'Sophie Martin',
    relationShip: 'Fille',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    contributions: 15
  },
  {
    id: '2',
    name: 'Thomas Dupont',
    relationShip: 'Petit-fils',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    contributions: 8
  },
  {
    id: '3',
    name: 'Émilie Rousseau',
    relationShip: 'Nièce',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    contributions: 12
  },
  {
    id: '4',
    name: 'Pierre Lambert',
    relationShip: 'Cousin',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    contributions: 6
  }
];

export const memories: Memory[] = [
  {
    id: '1',
    title: 'Notre voyage en Bretagne, été 1978',
    description: 'Ce jour-là, grand-mère nous avait emmenés à la plage. Elle nous racontait des histoires de sa jeunesse pendant que nous construisions des châteaux de sable.',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    createdAt: '23/04/2023',
    authorName: 'Sophie Martin'
  },
  {
    id: '2',
    title: 'Les 60 ans de papa, 1990',
    description: 'Toute la famille s\'était réunie pour fêter l\'anniversaire de papa. Cette photo capture parfaitement sa joie de voir tous ses enfants et petits-enfants réunis.',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    createdAt: '12/06/2023',
    authorName: 'Thomas Dupont'
  },
  {
    id: '3',
    title: 'Noël chez Mémé, 1995',
    description: 'Les repas de Noël chez grand-mère étaient toujours magiques. Je me souviens encore de l\'odeur de la bûche au chocolat et du sapin décoré.',
    imageUrl: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    createdAt: '01/01/2023',
    authorName: 'Émilie Rousseau'
  },
  {
    id: '4',
    title: 'La ferme de grand-père, 1983',
    description: 'Les étés passés à la ferme de grand-père ont façonné mon enfance. Nous aidions à nourrir les animaux et à cueillir les fruits du verger.',
    imageUrl: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1351&q=80',
    createdAt: '15/05/2023',
    authorName: 'Pierre Lambert'
  }
];

export const statistics = {
  totalBiographies: 27,
  totalMemories: 342,
  totalPhotos: 1256,
  totalVideos: 63,
  totalFamilies: 8
};

export const recentActivities = [
  { 
    id: '1', 
    action: 'a ajouté une photo', 
    person: 'Sophie Martin', 
    subject: 'à la biographie de Marie Durand', 
    time: 'il y a 2 heures' 
  },
  { 
    id: '2', 
    action: 'a partagé un souvenir', 
    person: 'Thomas Dupont', 
    subject: 'dans l\'album "Vacances d\'été 1985"', 
    time: 'il y a 5 heures' 
  },
  { 
    id: '3', 
    action: 'a commenté', 
    person: 'Émilie Rousseau', 
    subject: 'sur une photo de Jean-Claude Moreau', 
    time: 'hier' 
  },
  { 
    id: '4', 
    action: 'a créé une nouvelle biographie', 
    person: 'Pierre Lambert', 
    subject: 'pour Jeanne Dupré', 
    time: 'il y a 2 jours' 
  }
];
