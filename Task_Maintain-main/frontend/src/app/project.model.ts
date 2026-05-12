export type ProjectStatus = 'PLANNED' | 'IN_PROGRESS' | 'ON_HOLD' | 'DONE';

export interface Project {
  id: number;
  title: string;
  ownerName: string;
  description: string;
  status: ProjectStatus;
  priority: number;
  dueDate: string;
}

export interface ProjectFormModel {
  title: string;
  ownerName: string;
  description: string;
  status: ProjectStatus;
  priority: number;
  dueDate: string;
}

export const PROJECT_STATUSES: { label: string; value: ProjectStatus }[] = [
  { label: 'Planned', value: 'PLANNED' },
  { label: 'In progress', value: 'IN_PROGRESS' },
  { label: 'On hold', value: 'ON_HOLD' },
  { label: 'Done', value: 'DONE' }
];
