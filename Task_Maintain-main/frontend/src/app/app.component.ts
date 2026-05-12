import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project, ProjectFormModel, ProjectStatus, PROJECT_STATUSES } from './project.model';
import { ProjectService } from './project.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  readonly projectStatuses = PROJECT_STATUSES;
  readonly statusLabels: Record<ProjectStatus, string> = {
    PLANNED: 'Planned',
    IN_PROGRESS: 'In progress',
    ON_HOLD: 'On hold',
    DONE: 'Done'
  };

  projects: Project[] = [];
  form: ProjectFormModel = this.createEmptyProject();
  editingProjectId: number | null = null;
  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  constructor(private readonly projectService: ProjectService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  get activeCount(): number {
    return this.projects.filter((project) => project.status !== 'DONE').length;
  }

  get doneCount(): number {
    return this.projects.filter((project) => project.status === 'DONE').length;
  }

  loadProjects(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.projectService.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load projects from the backend.';
        this.isLoading = false;
      }
    });
  }

  startCreate(): void {
    this.editingProjectId = null;
    this.form = this.createEmptyProject();
    this.successMessage = '';
    this.errorMessage = '';
  }

  editProject(project: Project): void {
    this.editingProjectId = project.id;
    this.form = {
      title: project.title,
      ownerName: project.ownerName,
      description: project.description,
      status: project.status,
      priority: project.priority,
      dueDate: project.dueDate
    };
    this.successMessage = '';
    this.errorMessage = '';
  }

  saveProject(): void {
    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload: ProjectFormModel = {
      ...this.form,
      title: this.form.title.trim(),
      ownerName: this.form.ownerName.trim(),
      description: this.form.description.trim(),
      priority: Number(this.form.priority),
      dueDate: this.form.dueDate
    };

    const request = this.editingProjectId === null
      ? this.projectService.createProject(payload)
      : this.projectService.updateProject(this.editingProjectId, payload);

    request.subscribe({
      next: () => {
        this.successMessage = this.editingProjectId === null ? 'Project created successfully.' : 'Project updated successfully.';
        this.isSaving = false;
        this.startCreate();
        this.loadProjects();
      },
      error: () => {
        this.errorMessage = 'Unable to save the project. Please check the form and try again.';
        this.isSaving = false;
      }
    });
  }

  deleteProject(project: Project): void {
    if (!window.confirm(`Delete ${project.title}?`)) {
      return;
    }

    this.projectService.deleteProject(project.id).subscribe({
      next: () => {
        this.successMessage = 'Project deleted successfully.';
        this.loadProjects();
      },
      error: () => {
        this.errorMessage = 'Unable to delete the project.';
      }
    });
  }

  statusLabel(status: ProjectStatus): string {
    return this.statusLabels[status];
  }

  statusClass(status: ProjectStatus): string {
    const classes: Record<ProjectStatus, string> = {
      PLANNED: 'status-planned',
      IN_PROGRESS: 'status-progress',
      ON_HOLD: 'status-hold',
      DONE: 'status-done'
    };

    return classes[status];
  }

  private createEmptyProject(): ProjectFormModel {
    return {
      title: '',
      ownerName: '',
      description: '',
      status: 'PLANNED',
      priority: 3,
      dueDate: new Date().toISOString().split('T')[0]
    };
  }
}
