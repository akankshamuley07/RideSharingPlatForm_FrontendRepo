import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { IncidentListComponent } from './components/incident-list/incident-list.component';
import { IncidentTypesListComponent } from './components/incident-types-list/incident-types-list.component';
import { InvestigationDetailsComponent } from './components/investigation-details/investigation-details.component';
import { NewIncidentComponent } from './components/new-incident/new-incident.component';
import { TrackIncidentComponent } from './components/track-incident/track-incident.component';
import { HomeComponent } from './home/home.component';
const routes: Routes = [
  {
    path:'home',component:HomeComponent
  },
  {
    path:'incident',component:NewIncidentComponent
  },
  { path: 'incidentTypes',component:IncidentTypesListComponent},
  {
    path:'pendingIncident',component:IncidentListComponent
  },
  {
    path:'investigationDetails/:incidentId',component:TrackIncidentComponent
  },
  {
    path:'viewInvestigationDetails',component:InvestigationDetailsComponent
  }
  
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
