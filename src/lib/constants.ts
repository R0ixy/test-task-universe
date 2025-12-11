import { StatusEnum } from '@/lib/types';

export const TASK_LABELS = ['frontend', 'backend', 'bug', 'feature', 'urgent'];

export const TASK_STATUSES = [
  {
    value: 'backlog',
    label: 'Backlog'
  },
  {
    value: 'in_progress',
    label: 'In progress'
  },
  {
    value: 'done',
    label: 'Done'
  }
];


export const STATUSES_DICTIONARY: { [key: string]: string } = {
  [StatusEnum.BACKLOG]: 'Backlog',
  [StatusEnum.IN_PROGRESS]: 'In Progress',
  [StatusEnum.DONE]: 'Done',
}