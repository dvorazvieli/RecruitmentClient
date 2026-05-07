import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CandidateService } from '../../services/candidate';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatGridListModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  stats: any = null;

  constructor(private candidateService: CandidateService) { }

  ngOnInit(): void {
    this.candidateService.getDashboard().subscribe({
      next: (data) => this.stats = data,
      error: (err) => console.error('Error fetching dashboard data', err)
    });
  }
}