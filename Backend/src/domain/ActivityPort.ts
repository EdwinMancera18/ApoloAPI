import { Activity } from './Activity';

export interface ActivityPort {
  createActivity(activity: Omit<Activity, 'id'>): Promise<number>;
  getActivityById(id: number): Promise<Activity | null>;
  getActivityByName(name: string): Promise<Activity | null>;
  updateActivity(id: number, activity: Partial<Activity>): Promise<boolean>;
  deleteActivity(id: number): Promise<boolean>;
  getAllActivities(): Promise<Activity[]>;
  getActivitiesByProjectId(projectId: number): Promise<Activity[]>;
  getActivitiesByPriorityId(priorityId: number): Promise<Activity[]>;
  getActivitiesByStageId(stageId: number): Promise<Activity[]>;
}