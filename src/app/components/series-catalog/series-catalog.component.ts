import { Component, OnInit } from '@angular/core';
import { Series } from '../../models/series.model';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-catalog',
  templateUrl: './series-catalog.component.html',
  styleUrls: ['./series-catalog.component.scss']
})
export class SeriesCatalogComponent implements OnInit {
  series: Series[] = [];
  filteredSeries: Series[] = [];
  loading = true;
  error = '';
  searchQuery = '';
  
  genres: string[] = ['Все жанры'];
  selectedGenre = 'Все жанры';

  constructor(private seriesService: SeriesService) {}

  ngOnInit() {
    this.loadSeries();
    this.loadGenres();
  }

  loadSeries() {
    this.loading = true;
    this.seriesService.getAllSeries().subscribe({
      next: (series) => {
        this.series = series;
        this.filteredSeries = series;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Ошибка загрузки сериалов';
        this.loading = false;
        console.error(err);
      }
    });
  }

  loadGenres() {
    this.seriesService.getGenres().subscribe({
      next: (genres) => {
        this.genres = ['Все жанры', ...genres];
      }
    });
  }

  applyFilters() {
    let filtered = [...this.series];
    
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
      );
    }

    if (this.selectedGenre !== 'Все жанры') {
      filtered = filtered.filter(s => 
        s.genres.includes(this.selectedGenre)
      );
    }
    this.filteredSeries = filtered;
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
    this.filteredSeries = [...this.series];
  }

  getStatusText(status: string): string {
    return status === 'ongoing' ? 'В эфире' : 'Завершен';
  }

  getStatusClass(status: string): string {
    return status === 'ongoing' ? 'status-ongoing' : 'status-completed';
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/images/default-poster.jpg'; 
  }
}