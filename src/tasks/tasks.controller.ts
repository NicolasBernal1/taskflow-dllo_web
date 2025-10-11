import { Body, Controller, Param, ParseIntPipe, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamMemberGuard } from 'src/teams/guards/team-member/team-member.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { MoveTaskDto } from './dtos/move-task.dto';
import { TaskCreatedOutputDto } from './dtos/task-created-output.dto';

@UseGuards(AuthGuard('jwt'), TeamMemberGuard)
@Controller('teams/:teamId/projects/:projectId/tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService){}

  @Post()
  async create(@Request() req, @Param('teamId', ParseIntPipe) teamId: number, @Param('projectId', ParseIntPipe) projectId: number, @Body() createTaskDto: CreateTaskDto): Promise<BaseResponseDto<TaskCreatedOutputDto>>{
    return this.tasksService.create(req.user.sub, teamId, projectId, createTaskDto);
  }

  @Patch('move')
  moveTask(@Request() req, @Param('teamId', ParseIntPipe) teamId: number, @Param('projectId', ParseIntPipe) projectId: number, @Body() moveTaskDto: MoveTaskDto): Promise<BaseResponseDto<null>>{
    return this.tasksService.moveTask(req.user.sub, teamId, projectId, moveTaskDto);
  }
}
