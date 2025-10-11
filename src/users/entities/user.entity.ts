import { Comment } from "src/comments/entities/comment.entity";
import { TaskAssignment } from "src/tasks/entities/task-assignment.entity";
import { TeamMember } from "src/teams/entities/team-member.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TeamMember, (teamMembers) => teamMembers.user)
  teamMembers: TeamMember[];

  @OneToMany(() => Comment, (comments) => comments.user)
  comments: Comment[];

  @OneToMany(() => TaskAssignment, (taskAssignment) => taskAssignment.user)
  taskAssignments: TaskAssignment[];
}