import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "./User";
import { Activity } from "./Activity";

@Entity()
export class Project {
    @PrimaryGeneratedColumn() // Llave Primaria (PK)
    id!: number;

    @Column({type: "int", name: "manager_id"}) // Columna de la llave foránea
    manager_id!: number;

    @Column({type: "varchar", length: 64})
    name!: string;

    // Relación: Muchos proyectos pueden pertenecer a un usuario (manager)
    @ManyToOne(() => User, user => user.projectsManaged)
    @JoinColumn({ name: "manager_id" }) // Especifica la columna de la FK en esta tabla
    manager!: User; // Llave Foránea (FK) a user.id

    // Relación: Un proyecto puede tener muchas actividades
    @OneToMany(() => Activity, activity => activity.project)
    activities!: Activity[];
}