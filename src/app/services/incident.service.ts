import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Incident } from '../incident';
import {Observable} from 'rxjs';
import { InvestigationDetails } from '../investigation-details';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {

  private baseUrl1="http://localhost:8080/incidents/report";
  private pendingUrl="http://localhost:8080/incidents";
  private getIncidentById="http://localhost:8080/incidents/getbyId";

  private updateStatus="http://localhost:8080/incidents/investigationreport";


  constructor(private httpClient:HttpClient) { }


  reportIncident(incident:Incident): Observable<Incident>
  {
    return this.httpClient.post<Incident>(`${this.baseUrl1}`,incident);
  }

  updateStatusandUserId(incidentId:string,incident:Incident):Observable<Incident>{
    return this.httpClient.put<Incident>(`${this.updateStatus}/${incidentId}`,incident);

  }

  getPending():Observable<Incident[]>
  {
    return this.httpClient.get<Incident[]>(`${this.pendingUrl}`);
  }

  getById(incidentId:string):Observable<Incident>
  {
    return this.httpClient.get<Incident>(`${this.getIncidentById}/${incidentId}`);
  }

  getbyincidentId(incidentId:string):Observable<Incident>{
    return this.httpClient.get<Incident>(`${this.getIncidentById}/${incidentId}`);
  }

}
