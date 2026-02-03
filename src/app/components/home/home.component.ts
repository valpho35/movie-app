import { Component, OnInit } from '@angular/core';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  backgroundImage = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80';
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  loading = true;
  error = '';

  constructor(private movieService: MovieService) { }

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.loading = true;
    this.error = '';

    this.movieService.getAllMovies().subscribe({
      next: (movies) => {
        this.movies = movies;
        this.filteredMovies = movies;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Ошибка загрузки фильмов. Попробуйте позже.';
        this.loading = false;
        console.error('Error loading movies:', err);
      }
    });
  }

  onSearch(query: string) {
    this.movieService.searchMovies(query).subscribe({
      next: (movies: Movie[]) => {
        this.filteredMovies = movies;
      },
      error: (err: any) => {
        console.error('Search error:', err);
      }
    });
  }
}