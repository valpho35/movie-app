import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { MovieCardComponent } from './components/movie-card/movie-card.component';
import { MovieDetailComponent } from './components/movie-detail/movie-detail.component';
import { MoviesCatalogComponent } from './components/movies-catalog/movies-catalog.component';
import { SeriesCatalogComponent } from './components/series-catalog/series-catalog.component';
import { SeriesDetailComponent } from './components/series-detail/series-detail.component';
import { SeriesCardComponent } from './components/series-card/series-card.component';
import { HeaderComponent } from './shared/layout/header/header.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { SearchBarComponent } from './shared/search-bar/search-bar.component';
import { NewReleasesComponent } from './pages/new-releases/new-releases.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MovieCardComponent,
    MovieDetailComponent,
    MoviesCatalogComponent,
    HeaderComponent,
    FooterComponent,
    SearchBarComponent,
    NewReleasesComponent,
    SeriesCardComponent,
    SeriesCatalogComponent,
    SeriesDetailComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }