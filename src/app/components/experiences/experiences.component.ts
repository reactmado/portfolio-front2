import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperiencesService } from '../../services/experiences';
import { Experience } from '../../models/experience.model';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiences.component.html',
  styleUrls: ['./experiences.component.css']
})
export class ExperiencesComponent implements OnInit {
  experiences: Experience[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private experiencesService: ExperiencesService) {}

  ngOnInit(): void {
    this.loadExperiences();
  }

  loadExperiences(): void {
    this.loading = true;
    this.experiencesService.getExperiences().subscribe({
      next: (data) => {
        this.experiences = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load experiences';
        this.loading = false;
        console.error('Error loading experiences:', err);
      }
    });
  }
}
