import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Incident } from '../../incident';
import { InvestigationDetails } from '../../investigation-details';
import { IncidentService } from '../../services/incident.service';
import { InvestigationDetailsService } from '../../services/investigation-details.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-track-incident',
  standalone: true,
  templateUrl: './track-incident.component.html',
  styleUrls: ['./track-incident.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DatePipe
  ]
})
export class TrackIncidentComponent implements OnInit {
  investigationDetails: InvestigationDetails = new InvestigationDetails();
  investigationDetailsForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private incidentService: IncidentService,
    private investigationDetailsService: InvestigationDetailsService
  ) {}

  ngOnInit(): void {
    this.incidentService.getById(this.route.snapshot.params['incidentId']).subscribe(data => {
      this.investigationDetails.incident = data;
    });
    this.createForm();
  }

  createForm() {
    this.investigationDetailsForm = new FormGroup({
      findings: new FormControl(''),
      suggestion: new FormControl(''),
      investigationDate: new FormControl('')
    });
  }

  onSubmit() {
    if (this.investigationDetailsForm.valid) {
      const formData = this.investigationDetailsForm.value;
      const investigationDetailsData: InvestigationDetails = {
        investigationId: 0,
        findings: formData.findings,
        suggestion: formData.suggestion,
        investigationDate: formData.investigationDate,
        incident: {
          incidentId: this.investigationDetails.incident.incidentId
        }
      };

      const incident: Incident = {
        incidentId: this.investigationDetails.incident.incidentId,
        status: 'Closed'
      };

      this.incidentService.updateStatusandUserId(incident.incidentId, incident).subscribe(data => {
        console.log(data);
      });

      this.investigationDetailsService.updateInvestigation(incident.incidentId, investigationDetailsData).subscribe(() => {
        Swal.fire('Successfully Updated', `Incident Id - ${incident.incidentId}`, 'success');
        this.investigationDetailsForm.reset();
      });
    }
  }
}
