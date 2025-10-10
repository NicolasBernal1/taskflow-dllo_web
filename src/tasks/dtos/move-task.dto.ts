import { IsEnum, IsNotEmpty } from "class-validator";
import { TaskStatus } from "src/common/task-status.enum";

export class MoveTaskDto{
  @IsNotEmpty()
  taskId: number;

  @IsEnum(TaskStatus)
  newStatus: TaskStatus;
}