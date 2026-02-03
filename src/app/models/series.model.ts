export interface Series {
  id: string | number;
  title: string;
  description: string;
  totalSeasons: number;
  totalEpisodes: number;
  episodes: Episode[];
  releaseDate: Date | string;
  releaseYear: number;
  rating: number;
  views: number;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  genres: string[];
  director?: string;
  cast: string[];
  country: string;
  language: string;
  ageRating: string;
  status: 'ongoing' | 'completed' | 'announced';
  isFeatured?: boolean;
  isNew?: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
  type?: 'series';
}

export interface Episode {
  id: string | number;
  seasonNumber: number;
  episodeNumber: number;
  title: string;
  description: string;
  duration: number;
  releaseDate: Date | string;
  videoUrl: string;
  thumbnailUrl: string;
  views: number;
  rating?: number;
}

export interface SeriesResponse {
  success: boolean;
  data: Series | Series[];
  total?: number;
  page?: number;
  limit?: number;
}

export interface SeriesFilters {
  genre?: string;
  year?: number;
  status?: 'ongoing' | 'completed';
  rating?: number;
  sortBy?: 'newest' | 'popular' | 'rating' | 'title';
  search?: string;
  page?: number;
  limit?: number;
}