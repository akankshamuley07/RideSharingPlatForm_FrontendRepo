import { Component, OnInit } from '@angular/core';
import { IncidentTypes } from '../../incident-types';
import { IncidentTypesService } from '../../services/incident-types.service';

@Component({
  selector: 'app-incident-types-list',
  templateUrl: './incident-types-list.component.html',
  styleUrl: './incident-types-list.component.css'
})
export class IncidentTypesListComponent implements OnInit{

  incidentType:IncidentTypes[]=[];

  constructor(private incidentTypesService:IncidentTypesService){


  }
  ngOnInit(): void {
    this.getIncidentTypes();
    
  }
  private getIncidentTypes()
  {
    this.incidentTypesService.getIncidentTypes().subscribe(data=>{
      this.incidentType=data;
    });
  }


}
