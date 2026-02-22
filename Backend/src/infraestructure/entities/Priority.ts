import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Activity } from "./Activity";

@Entity()
export class Priority {
    @PrimaryGeneratedColumn() // Llave Primaria (PK)
    id!: number;

    @Column({type: "int"})
    index!: number;

    @Column({type: "varchar", length: 64})
    name!: string;

    // Relación: Una prioridad puede estar en muchas actividades
    @OneToMany(() => Activity, activity => activity.priority)
    activities!: Activity[];
}