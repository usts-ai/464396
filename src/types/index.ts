export interface Memory {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  authorName: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationShip: string;
  imageUrl: string;
  birthYear?: string;
  deathYear?: string;
  memories?: Memory[];
  contributions: number;
}

export interface Biography {
  id: string;
  personName: string;
  imageUrl: string;
  birthDate: string;
  deathDate?: string;
  shortDescription: string;
  isPublic: boolean;
  stories: number;
  photos: number;
  videos: number;
  contributors: number;
}
