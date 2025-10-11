import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TeamMember } from "./team-member.entity";
import { Project } from "src/projects/entities/project.entity";
import { User } from "src/users/entities/user.entity";

@Entity()
export class Team{
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true, default: '' })
  description?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  owner: User;

  @OneToMany(() => TeamMember, (teamMembers) => teamMembers.team)
  teamMembers: TeamMember[];

  @OneToMany(() => Project, (projects) => projects.team)
  projects: Project[];
}