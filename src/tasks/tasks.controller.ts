import { Body, Controller, Param, ParseIntPipe, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamMemberGuard } from 'src/teams/guards/team-member/team-member.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dtos/create-task.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';

@Controller('teams/:teamId/projects/:projectId/tasks')
@UseGuards(AuthGuard('jwt'), TeamMemberGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService){}

  @Post()
  async create(@Request() req, @Param('teamId', ParseIntPipe) teamId: number, @Param('projectId', ParseIntPipe) projectId: number, @Body() createTaskDto: CreateTaskDto): Promise<BaseResponseDto<null>>{
    return this.tasksService.create(req.user.sub, teamId, projectId, createTaskDto);
  }
}
