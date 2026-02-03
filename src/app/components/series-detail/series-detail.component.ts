import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Series } from '../../models/series.model';
import { SeriesService } from '../../services/series.service';

@Component({
  selector: 'app-series-detail',
  templateUrl: './series-detail.component.html',
  styleUrls: ['./series-detail.component.scss']
})
export class SeriesDetailComponent implements OnInit {
  series: Series | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seriesService: SeriesService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadSeries(id);
    });
  }

  loadSeries(id: number) {
    this.loading = true;
    this.error = null;

    this.seriesService.getSeriesById(id).subscribe({
      next: (series) => {
        if (series) {
          this.series = series;
          this.loading = false;
        } else {
          this.error = 'Сериал не найден';
          this.loading = false;
        }
      },
      error: (err) => {
        this.error = 'Ошибка загрузки сериала';
        this.loading = false;
        console.error(err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/series']);
  }

  playTrailer() {
    if (this.series?.trailerUrl) {
      window.open(this.series.trailerUrl, '_blank');
    }
  }
}