export interface Movie {
  id: string | number;
  title: string;
  description: string;
  duration: number;
  releaseDate: Date | string;
  year: number;
  rating: number;
  views: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  genre: string[];
  director?: string;
  cast: string[];
  country: string;
  language: string;
  ageRating: string; 
  isFeatured?: boolean;
  isNew?: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
  type?: 'movie'; 
}

export interface MovieResponse {
  success: boolean;
  data: Movie | Movie[];
  total?: number;
  page?: number;
  limit?: number;
}

export interface MovieFilters {
  genre?: string;
  year?: number;
  rating?: number;
  sortBy?: 'newest' | 'popular' | 'rating' | 'title';
  search?: string;
  page?: number;
  limit?: number;
}