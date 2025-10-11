import { IsEnum, IsNotEmpty, IsOptional } from "class-validator";
import { TaskStatus } from "src/common/task-status.enum";

export class TaskCreatedOutputDto {
  @IsNotEmpty()
  id: number;

  @IsNotEmpty()
  title: string;

  @IsOptional()
  description: string;

  @IsNotEmpty()
  @IsEnum(TaskStatus)
  status: TaskStatus

  @IsNotEmpty()
  project: {
    id: number,
    name: string,
    description: string
  }
}