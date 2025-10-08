import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum TaskStatus{
  TO_DO = 'Por Hacer',
  IN_PROGRESS = 'En Progreso',
  DONE = 'Hecho'
}

@Entity()
export class TaskList {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: TaskStatus })
  type: TaskStatus;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}