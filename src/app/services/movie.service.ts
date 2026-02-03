import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiUrl = 'http://localhost:3000/movies';
  constructor(private http: HttpClient) { }

  getAllMovies(): Observable<Movie[]> {
    return this.http.get<Movie[]>(this.apiUrl).pipe(
      catchError((error) => {
        console.error('❌ Ошибка загрузки фильмов:', error);
        return [];
      })
    );
  }

  filterMovies(filters: any): Observable<Movie[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        let filtered = [...movies];
        if (filters.searchQuery) {
          const query = filters.searchQuery.toLowerCase().trim();
          filtered = filtered.filter(movie =>
            movie.title.toLowerCase().includes(query) ||
            movie.description.toLowerCase().includes(query)
          );
        }

        if (filters.genre && filters.genre !== 'all') {
          filtered = filtered.filter(movie =>
            movie.genre.some(g =>
              g.toLowerCase() === filters.genre.toLowerCase()
            )
          );
        }

        if (filters.minYear) {
          filtered = filtered.filter(movie =>
            movie.year >= parseInt(filters.minYear)
          );
        }

        if (filters.maxYear) {
          filtered = filtered.filter(movie =>
            movie.year <= parseInt(filters.maxYear)
          );
        }

        if (filters.minRating) {
          filtered = filtered.filter(movie =>
            movie.rating >= parseFloat(filters.minRating)
          );
        }

        if (filters.sortBy) {
          filtered = this.sortMovies(
            filtered,
            filters.sortBy,
            filters.sortOrder || 'desc'
          );
        }

        return filtered;
      })
    );
  }

  private sortMovies(movies: Movie[], sortBy: string, order: 'asc' | 'desc'): Movie[] {
    return [...movies].sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'year':
          aValue = a.year;
          bValue = b.year;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'duration':
          aValue = a.duration;
          bValue = b.duration;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return order === 'asc' ? -1 : 1;
      if (aValue > bValue) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }

  getGenres(): Observable<string[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        const genres = new Set<string>();
        movies.forEach(movie => {
          movie.genre.forEach(g => genres.add(g));
        });
        return Array.from(genres).sort();
      })
    );
  }

  getYears(): Observable<number[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        const years = movies.map(movie => movie.year);
        return [...new Set(years)].sort((a, b) => b - a);
      })
    );
  }

  getMovieById(id: number): Observable<Movie | undefined> {
    return this.getAllMovies().pipe(
      map(movies => movies.find(movie => movie.id === id))
    );
  }

  searchMovies(query: string): Observable<Movie[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        if (!query.trim()) return movies;
        return movies.filter(movie =>
          movie.title.toLowerCase().includes(query.toLowerCase())
        );
      })
    );
  }

  filterByGenre(genre: string): Observable<Movie[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        if (!genre) return movies;
        return movies.filter(movie =>
          movie.genre.includes(genre)
        );
      })
    );
  }

  getNewMovies(period: string): Observable<Movie[]> {
    return this.getAllMovies().pipe(
      map(movies => {
        const currentYear = new Date().getFullYear();
        return movies.filter(movie =>
          movie.year >= currentYear - 1
        );
      })
    );
  }
}