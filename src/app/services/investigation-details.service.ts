import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Incident } from '../incident';
import { InvestigationDetails } from '../investigation-details';

@Injectable({
  providedIn: 'root'
})
export class InvestigationDetailsService {

  // private baseUrl!: "http://localhost:8080/investigationDetails";

  constructor( private httpClient:HttpClient) { }

  updateInvestigation(incidentId:string,investigationDetails:InvestigationDetails):Observable<InvestigationDetails>
  {
    const APIURL ="http://localhost:8080/investigationDetails/updateInvestigationDetails"
    // const url = `${this.baseUrl}/updateInvestigationDetails/${incidentId}`;
    return this.httpClient.put<InvestigationDetails>(`${APIURL}/${incidentId}`, investigationDetails);
  }

  getInvestigationDetailsByIncidentId(incidentId:string):Observable<InvestigationDetails>{
  const API ="http://localhost:8080/investigationDetails"
    return this.httpClient.get<InvestigationDetails>(`${API}/${incidentId}`);

  }


}
