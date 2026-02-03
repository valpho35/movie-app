import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MoviesCatalogComponent } from './components/movies-catalog/movies-catalog.component';
import { MovieDetailComponent } from './components/movie-detail/movie-detail.component';
import { SeriesCatalogComponent } from './components/series-catalog/series-catalog.component';
import { SeriesDetailComponent } from './components/series-detail/series-detail.component';
import { NewReleasesComponent } from './pages/new-releases/new-releases.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'movies', component: MoviesCatalogComponent },
  { path: 'movies/:id', component: MovieDetailComponent },
  { path: 'series', component: SeriesCatalogComponent },
  { path: 'series/:id', component: SeriesDetailComponent },
  { path: 'new', component: NewReleasesComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }