import { Comment } from 'src/comments/entities/comment.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { TaskAssignment } from './task-assignment.entity';
import { TaskList } from 'src/lists/entities/task-list.entity';
import { TaskStatus } from 'src/common/task-status.enum';


@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'enum', enum: TaskStatus ,default: TaskStatus.TO_DO })
  status: TaskStatus;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => Comment, (comments) => comments.task)
  comments: Comment[];

  @OneToMany(() => TaskAssignment, (taskAssignments) => taskAssignments.task)
  taskAssignments: TaskAssignment[];

  @ManyToOne(() => TaskList, (taskList) => taskList.tasks, { onDelete: 'CASCADE' }) 
  @JoinColumn({ name: 'taskList_id' })
  taskList: TaskList;
}
