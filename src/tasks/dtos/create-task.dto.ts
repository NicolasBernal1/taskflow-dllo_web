import { IsEnum, IsNotEmpty, IsOptional } from "class-validator";
import { TaskStatus } from "src/common/task-status.enum";
import { User } from "src/users/entities/user.entity";

export class CreateTaskDto{
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description?: string;

  @IsNotEmpty()
  @IsEnum(TaskStatus)
  status: TaskStatus;

  @IsNotEmpty()
  userAssigned: User;
}