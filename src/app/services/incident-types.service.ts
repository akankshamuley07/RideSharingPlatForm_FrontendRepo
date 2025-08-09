import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IncidentTypes } from '../incident-types';
import{Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncidentTypesService {

  private baseUrl="http://localhost:8080/incidents/types";
  constructor(private httpClient: HttpClient) { }

  getIncidentTypes():Observable<IncidentTypes[]>
  {
    return this.httpClient.get<IncidentTypes[]>(`${this.baseUrl}`);

  }
}
