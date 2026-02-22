import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Project } from "./Project";
import { Priority } from "./Priority";
import { Stage } from "./Stage";

@Entity()
export class Activity {
    @PrimaryGeneratedColumn() // Llave Primaria (PK)
    id!: number;

    @Column({type: "int", name: "project_id"})
    project_id!: number;

    @Column({type: "int", name: "priority_id"})
    priority_id!: number;

    @Column({type: "int", name: "stage_id"})
    stage_id!: number;

    @Column({type: "varchar", length: 64})
    name!: string;

    @Column({type: "text"})
    description!: string;

    @Column({type: "tinyint", default: 0})
    cancelled!: number;

    // Relación: Muchas actividades pueden pertenecer a un proyecto
    @ManyToOne(() => Project, project => project.activities)
    @JoinColumn({ name: "project_id" }) // Llave Foránea (FK) a project.id
    project!: Project;

    // Relación: Muchas actividades pueden tener una prioridad
    @ManyToOne(() => Priority, priority => priority.activities)
    @JoinColumn({ name: "priority_id" }) // Llave Foránea (FK) a priority.id
    priority!: Priority;

    // Relación: Muchas actividades pueden estar en una etapa
    @ManyToOne(() => Stage, stage => stage.activities)
    @JoinColumn({ name: "stage_id" }) // Llave Foránea (FK) a stage.id
    stage!: Stage;
}