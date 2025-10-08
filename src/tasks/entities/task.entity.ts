import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum TaskStatus{
  TO_DO = 'Por Hacer',
  IN_PROGRESS = 'En Progreso',
  DONE = 'Hecho'
}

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
}
