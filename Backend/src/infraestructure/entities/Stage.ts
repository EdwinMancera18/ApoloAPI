import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { Activity } from "./Activity";

@Entity()
export class Stage {
    @PrimaryGeneratedColumn() // Llave Primaria (PK)
    id!: number;

    @Column({type: "int"})
    index!: number;

    @Column({type: "varchar", length: 64})
    name!: string;

    // Relación: Una etapa puede estar en muchas actividades
    @OneToMany(() => Activity, activity => activity.stage)
    activities!: Activity[];
}