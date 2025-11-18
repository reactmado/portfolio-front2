// src/app/components/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProjectsService } from '../../services/projects';
import { ExperiencesService } from '../../services/experiences';
import { ToolsService } from '../../services/tools';
import { ContactService } from '../../services/contact';
import { Project } from '../../models/project.model';
import { Experience } from '../../models/experience.model';
import { Tool } from '../../models/tool.model';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  projects: Project[] = [];
  experiences: Experience[] = [];
  tools: Tool[] = [];
  contacts: Contact[] = [];

  showProjectForm = false;
  showExperienceForm = false;
  showToolForm = false;
  showContactForm = false;

  editingProject: Project | null = null;
  editingExperience: Experience | null = null;
  editingTool: Tool | null = null;
  editingContact: Contact | null = null;

  newProject: Project = this.getEmptyProject();
  newExperience: Experience = this.getEmptyExperience();
  newTool: Tool = this.getEmptyTool();
  newContact: Contact = this.getEmptyContact();

  constructor(
    private projectsService: ProjectsService,
    private experiencesService: ExperiencesService,
    private toolsService: ToolsService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    this.loadAllData();
  }

  loadAllData(): void {
    this.loadProjects();
    this.loadExperiences();
    this.loadTools();
    this.loadContacts();
  }

  // Projects Methods
  loadProjects(): void {
    this.projectsService.getProjects().subscribe({
      next: (data) => this.projects = data,
      error: (err) => console.error('Error loading projects:', err)
    });
  }

  openProjectForm(project?: Project): void {
    if (project) {
      this.editingProject = project;
      this.newProject = { ...project };
    } else {
      this.editingProject = null;
      this.newProject = this.getEmptyProject();
    }
    this.showProjectForm = true;
  }

  saveProject(): void {
    if (this.editingProject) {
      this.projectsService.updateProject(this.editingProject.id, this.newProject).subscribe({
        next: () => {
          this.loadProjects();
          this.closeProjectForm();
        },
        error: (err) => console.error('Error updating project:', err)
      });
    } else {
      this.projectsService.createProject(this.newProject).subscribe({
        next: () => {
          this.loadProjects();
          this.closeProjectForm();
        },
        error: (err) => console.error('Error creating project:', err)
      });
    }
  }

  deleteProject(id: number): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectsService.deleteProject(id).subscribe({
        next: () => this.loadProjects(),
        error: (err) => console.error('Error deleting project:', err)
      });
    }
  }

  closeProjectForm(): void {
    this.showProjectForm = false;
    this.editingProject = null;
    this.newProject = this.getEmptyProject();
  }

  // Experiences Methods
  loadExperiences(): void {
    this.experiencesService.getExperiences().subscribe({
      next: (data) => this.experiences = data,
      error: (err) => console.error('Error loading experiences:', err)
    });
  }

  openExperienceForm(experience?: Experience): void {
    if (experience) {
      this.editingExperience = experience;
      this.newExperience = { ...experience };
    } else {
      this.editingExperience = null;
      this.newExperience = this.getEmptyExperience();
    }
    this.showExperienceForm = true;
  }

  saveExperience(): void {
    if (this.editingExperience) {
      this.experiencesService.updateExperience(this.editingExperience.id, this.newExperience).subscribe({
        next: () => {
          this.loadExperiences();
          this.closeExperienceForm();
        },
        error: (err) => console.error('Error updating experience:', err)
      });
    } else {
      this.experiencesService.createExperience(this.newExperience).subscribe({
        next: () => {
          this.loadExperiences();
          this.closeExperienceForm();
        },
        error: (err) => console.error('Error creating experience:', err)
      });
    }
  }

  deleteExperience(id: number): void {
    if (confirm('Are you sure you want to delete this experience?')) {
      this.experiencesService.deleteExperience(id).subscribe({
        next: () => this.loadExperiences(),
        error: (err) => console.error('Error deleting experience:', err)
      });
    }
  }

  closeExperienceForm(): void {
    this.showExperienceForm = false;
    this.editingExperience = null;
    this.newExperience = this.getEmptyExperience();
  }

  // Tools Methods
  loadTools(): void {
    this.toolsService.getTools().subscribe({
      next: (data) => this.tools = data,
      error: (err) => console.error('Error loading tools:', err)
    });
  }

  openToolForm(tool?: Tool): void {
    if (tool) {
      this.editingTool = tool;
      this.newTool = { ...tool };
    } else {
      this.editingTool = null;
      this.newTool = this.getEmptyTool();
    }
    this.showToolForm = true;
  }

  saveTool(): void {
    if (this.editingTool) {
      this.toolsService.updateTool(this.editingTool.id, this.newTool).subscribe({
        next: () => {
          this.loadTools();
          this.closeToolForm();
        },
        error: (err) => console.error('Error updating tool:', err)
      });
    } else {
      this.toolsService.createTool(this.newTool).subscribe({
        next: () => {
          this.loadTools();
          this.closeToolForm();
        },
        error: (err) => console.error('Error creating tool:', err)
      });
    }
  }

  deleteTool(id: number): void {
    if (confirm('Are you sure you want to delete this tool?')) {
      this.toolsService.deleteTool(id).subscribe({
        next: () => this.loadTools(),
        error: (err) => console.error('Error deleting tool:', err)
      });
    }
  }

  closeToolForm(): void {
    this.showToolForm = false;
    this.editingTool = null;
    this.newTool = this.getEmptyTool();
  }

  // Contacts Methods
  loadContacts(): void {
    this.contactService.getContacts().subscribe({
      next: (data) => this.contacts = data,
      error: (err) => console.error('Error loading contacts:', err)
    });
  }

  openContactForm(contact?: Contact): void {
    if (contact) {
      this.editingContact = contact;
      this.newContact = { ...contact };
    } else {
      this.editingContact = null;
      this.newContact = this.getEmptyContact();
    }
    this.showContactForm = true;
  }

  saveContact(): void {
    if (this.editingContact) {
      this.contactService.updateContact(this.editingContact.id, this.newContact).subscribe({
        next: () => {
          this.loadContacts();
          this.closeContactForm();
        },
        error: (err) => console.error('Error updating contact:', err)
      });
    } else {
      this.contactService.createContact(this.newContact).subscribe({
        next: () => {
          this.loadContacts();
          this.closeContactForm();
        },
        error: (err) => console.error('Error creating contact:', err)
      });
    }
  }

  deleteContact(id: number): void {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.contactService.deleteContact(id).subscribe({
        next: () => this.loadContacts(),
        error: (err) => console.error('Error deleting contact:', err)
      });
    }
  }

  closeContactForm(): void {
    this.showContactForm = false;
    this.editingContact = null;
    this.newContact = this.getEmptyContact();
  }

  // Helper Methods
  getEmptyProject(): Project {
    return { id: 0, title: '', description: '', technologies: [] };
  }

  getEmptyExperience(): Experience {
    return { id: 0, company: '', position: '', duration: '', description: '' };
  }

  getEmptyTool(): Tool {
    return { id: 0, name: '', category: '' };
  }

  getEmptyContact(): Contact {
    return { id: 0, type: '', value: '', label: '' };
  }

  addTechnology(): void {
    if (!this.newProject.technologies) {
      this.newProject.technologies = [];
    }
    this.newProject.technologies.push('');
  }

  removeTechnology(index: number): void {
    this.newProject.technologies.splice(index, 1);
  }

  trackByIndex(index: number): number {
    return index;
  }
}