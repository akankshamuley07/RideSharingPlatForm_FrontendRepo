import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { IncidentService } from '../../services/incident.service';
import { Incident } from '../../incident';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  templateUrl: './incident-list.component.html',
  styleUrls: ['./incident-list.component.css'],
  imports: [CommonModule, DatePipe]
})
export class IncidentListComponent implements OnInit {
  incident!: Incident[];

  constructor(private incidentService: IncidentService, private router: Router) {}

  public onViewDetailsClick(incidentId: string) {
    this.router.navigate(['/investigationDetails', incidentId]);
  }

  ngOnInit(): void {
    this.getPendingIncidents();
  }

  private getPendingIncidents() {
    this.incidentService.getPending().subscribe({
      next: data => {
        this.incident = data;
      }
    });
  }
}
