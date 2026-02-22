import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Project } from "./Project";

@Entity()
export class User {
    @PrimaryGeneratedColumn() // Llave primaria (PK)
    id!: number;

    @Column({type: "varchar", length: 128})
    name!: string;

    @Column({type: "varchar", length: 64, unique: true})
    account!: string;

    @Column({type: "varchar", length: 255})
    password!: string;

    @Column({type: "tinyint", default: 0})
    disabled!: number;

    //Relación: Un usuario puede gestionar muchos proyectos
    @OneToMany(() => Project, (project) => project.manager)
    projectsManaged!: Project[];
}