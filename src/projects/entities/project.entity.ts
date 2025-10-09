import { TaskList } from "src/lists/entities/task-list.entity";
import { Team } from "src/teams/entities/team.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description?: string;

 @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TaskList, (taskLists) => taskLists.project)
  taskLists: TaskList[];

  @ManyToOne(() => Team, (team) => team.projects, { onDelete: "CASCADE" })
  @JoinColumn({ name: 'team_id' })
  team: Team;
}