import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NewIncidentComponent } from './components/new-incident/new-incident.component';
import { IncidentListComponent } from './components/incident-list/incident-list.component';
import { TrackIncidentComponent } from './components/track-incident/track-incident.component';
import { IncidentTypesListComponent } from './components/incident-types-list/incident-types-list.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerInput } from '@angular/material/datepicker';


import { MatDatepicker } from '@angular/material/datepicker';
import { InvestigationDetailsComponent } from './components/investigation-details/investigation-details.component';
import { HomeComponent } from './home/home.component';



@NgModule({
  
imports: [
  BrowserModule,
  AppRoutingModule,
  HttpClientModule,
  ReactiveFormsModule,
  FormsModule,
  MatTableModule,
  MatSortModule,
  MatDatepickerModule,
  MatInputModule,
  AppComponent,
  MatDatepickerInput,
  MatDatepicker,
  NewIncidentComponent,
  IncidentListComponent,
  TrackIncidentComponent,
  IncidentTypesListComponent,
  InvestigationDetailsComponent,
  HomeComponent
],

  providers: [
    provideClientHydration(),
    provideAnimationsAsync('noop')
  ],
})
export class AppModule { }
