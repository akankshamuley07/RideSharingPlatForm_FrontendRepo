import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { Incident } from '../../incident';
import { IncidentTypes } from '../../incident-types';
import { IncidentTypesService } from '../../services/incident-types.service';
import { IncidentService } from '../../services/incident.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-new-incident',
  standalone: true,
  templateUrl: './new-incident.component.html',
  styleUrls: ['./new-incident.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class NewIncidentComponent implements OnInit {
  incidentForm!: FormGroup;
  incidentTypesList!: IncidentTypes[];
  maxDate!: string;
  selection: number = 0;

  constructor(
    private incidentService: IncidentService,
    private incidentTypesService: IncidentTypesService
  ) {}

  ngOnInit(): void {
    this.fetchIncidentTypes();
    this.createForm();
    this.setMaxDate();
  }

  setMaxDate(): void {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    let month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    let day = currentDate.getDate().toString().padStart(2, '0');
    this.maxDate = `${year}-${month}-${day}`;
  }

  fetchIncidentTypes(): void {
    this.incidentTypesService.getIncidentTypes().subscribe((incidentTypesList) => {
      this.incidentTypesList = incidentTypesList;
      console.log(incidentTypesList);
    });
  }

  createForm(): void {
    this.incidentForm = new FormGroup({
      incidentDate: new FormControl(''),
      reportDate: new FormControl(''),
      incidentReportedByUserId: new FormControl(''),
      incidentTypeId: new FormControl(null),
      incidentSummary: new FormControl(''),
      incidentDetails: new FormControl(''),
      bookingId: new FormControl('')
    });
  }

  onSelectOption(event: any): void {
    console.log(event.value);
    this.selection = event.value;
  }

  onSubmit(): void {
    if (this.incidentForm.valid) {
      const formData = this.incidentForm.value;
      const incident: Incident = {
        incidentId: "null",
        incidentDate: formData.incidentDate,
        reportDate: formData.reportDate,
        incidentReportedByUserId: formData.incidentReportedByUserId,
        incidentTypes: { incidentTypeId: this.selection },
        resolutionETA: new Date(),
        investigatedByUserId: formData.investigatedByUserId,
        incidentSummary: formData.incidentSummary,
        incidentDetails: formData.incidentDetails,
        bookingId: formData.bookingId,
        status: "Pending"
      };

      this.incidentService.reportIncident(incident).subscribe({
        next: (data: Incident) => {
          console.log(data);
          Swal.fire('Successfully Reported', `Incident Id - ${data.incidentId}`, 'success');
          this.incidentForm.reset();
        },
        error: (error: any) => {
          console.log(error);
          Swal.fire('Error', error.error.errordesc, 'error');
        }
      });
    } else {
      Swal.fire('Error', 'Required', 'error');
    }
  }
}
