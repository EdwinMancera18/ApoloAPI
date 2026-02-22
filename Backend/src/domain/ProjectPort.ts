import { Project } from "./Project";
import { Activity } from "./Activity";

export interface ProjectPort{
    createProject(project: Omit<Project, "id">): Promise<number>;
    getProjectById(id: number): Promise<Project | null>;
    getProjectByName(name: string): Promise<Project | null>;
    getAllProjects(): Promise<Project[]>;
    getProjectsByManagerId(managerId: number): Promise<Project[]>;
    getActivitiesByProjectId(projectId: number): Promise<Activity[]>;
    updateProject(id: number, project: Partial<Project>): Promise<boolean>;
    deleteProject(id: number): Promise<boolean>;
}