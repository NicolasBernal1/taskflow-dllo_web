import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TeamMember } from "./team-member.entity";
import { Project } from "src/projects/entities/project.entity";

@Entity()
export class Team{
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TeamMember, (teamMembers) => teamMembers.team)
  teamMembers: TeamMember[];

  @OneToMany(() => Project, (projects) => projects.team)
  projects: Project[];
}