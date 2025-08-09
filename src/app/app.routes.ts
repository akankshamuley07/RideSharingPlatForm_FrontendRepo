import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NewIncidentComponent } from './components/new-incident/new-incident.component';
import { IncidentTypesListComponent } from './components/incident-types-list/incident-types-list.component';
import { IncidentListComponent } from './components/incident-list/incident-list.component';
import { TrackIncidentComponent } from './components/track-incident/track-incident.component';
import { InvestigationDetailsComponent } from './components/investigation-details/investigation-details.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'incident', component: NewIncidentComponent },
  { path: 'incidentTypes', component: IncidentTypesListComponent },
  { path: 'pendingIncident', component: IncidentListComponent },
  { path: 'investigationDetails/:incidentId', component: TrackIncidentComponent },
  { path: 'viewInvestigationDetails', component: InvestigationDetailsComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
