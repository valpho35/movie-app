import { Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movies-catalog',
  templateUrl: './movies-catalog.component.html',
  styleUrls: ['./movies-catalog.component.scss']
})
export class MoviesCatalogComponent implements OnInit {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  loading = true;
  error = '';
  searchQuery = '';
  
  genres: string[] = ['Все жанры'];
  selectedGenre = 'Все жанры';

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadMovies();
    this.loadGenres();
  }

  loadMovies() {
    this.loading = true;
    this.movieService.getAllMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.filteredMovies = movies;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Ошибка загрузки фильмов';
        this.loading = false;
        console.error(err);
      }
    });
  }

  loadGenres() {
    this.movieService.getGenres().subscribe({
      next: (genres) => {
        this.genres = ['Все жанры', ...genres];
      }
    });
  }

  applyFilters() {
    let filtered = [...this.movies];
    
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.description.toLowerCase().includes(query)
      );
    }

    if (this.selectedGenre !== 'Все жанры') {
      filtered = filtered.filter(movie => 
        movie.genre.includes(this.selectedGenre)
      );
    }
    this.filteredMovies = filtered;
  }

  onSearch() {
    this.applyFilters();
  }

  onGenreChange() {
    this.applyFilters();
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedGenre = 'Все жанры';
    this.filteredMovies = [...this.movies];
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}ч ${mins}м` : `${mins}м`;
  }
}