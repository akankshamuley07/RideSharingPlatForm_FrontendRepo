import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Incident } from '../../incident';
import { InvestigationDetails } from '../../investigation-details';
import { IncidentService } from '../../services/incident.service';
import { InvestigationDetailsService } from '../../services/investigation-details.service';

@Component({
  selector: 'app-investigation-details',
  standalone: true,
  templateUrl: './investigation-details.component.html',
  styleUrls: ['./investigation-details.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    DatePipe
  ]
})
export class InvestigationDetailsComponent implements OnInit {
  incidentId!: string;
  incident!: Incident;
  investigationDetails!: InvestigationDetails;

  constructor(
    private investigationService: InvestigationDetailsService,
    private incidentService: IncidentService
  ) {}

  ngOnInit(): void {}

  search(): void {
    this.incidentService.getbyincidentId(this.incidentId).subscribe({
      next: data => {
        if (data) {
          this.incident = data;
        } else {
          Swal.fire('RequestId does not exist', '', 'error');
        }
      },
      error: () => Swal.fire('RequestId does not exist', '', 'error')
    });

    this.investigationService.getInvestigationDetailsByIncidentId(this.incidentId).subscribe(details => {
      this.investigationDetails = details;
      console.log(this.investigationDetails);
    });
  }
}
