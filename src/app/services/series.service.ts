import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Series } from '../models/series.model';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private apiUrl = 'http://localhost:3000/series';

  constructor(private http: HttpClient) {}

   getAllSeries(): Observable<Series[]> {
    return this.http.get<Series[]>(this.apiUrl).pipe(
      catchError((error) => {
        console.error('❌ Ошибка загрузки сериалов:', error);
        return [];
      })
    );
  }

  getSeriesById(id: number): Observable<Series | undefined> {
    return this.getAllSeries().pipe(
      map(series => series.find(s => s.id === id))
    );
  }

  getGenres(): Observable<string[]> {
    return this.getAllSeries().pipe(
      map(series => {
        const genres = new Set<string>();
        series.forEach(s => {
          s.genres.forEach(g => genres.add(g));
        });
        return Array.from(genres).sort();
      })
    );
  }
}