export enum StatusEnum {
  BACKLOG = 'backlog',
  IN_PROGRESS = 'in_progress',
  DONE = 'done',
}

export type Status = StatusEnum.BACKLOG | StatusEnum.IN_PROGRESS | StatusEnum.DONE;

export type Label = 'frontend' | 'backend' | 'bug' | 'feature' | 'urgent';

export enum Modals {
  EDIT_TASK = 'editTask',
  DELETE_TASK = 'deleteTask',
  CREATE_TASK = 'createTask',
}

export interface Task {
  id: string;
  name: string;
  key: string;
  description: string;
  status: Status;
  labels: Label[];
}

export type Params = Promise<{ id: string }>;

export type ApiError = {
  message: string;
  status: number;
};