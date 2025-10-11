import { Body, Controller, Param, ParseIntPipe, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateProjectDto } from './dtos/create-project.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { ProjectsService } from './projects.service';
import { TeamMemberGuard } from 'src/teams/guards/team-member/team-member.guard';
import { ProjectCreatedOutputDto } from './dtos/project-created-output.dto';

@UseGuards(AuthGuard('jwt'), TeamMemberGuard)
@Controller('teams/:teamId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService){}

  @Post()
  createProject(@Request() req, @Param('teamId', ParseIntPipe) teamId: number, @Body() createProjectDto: CreateProjectDto): Promise<BaseResponseDto<ProjectCreatedOutputDto>>{
    return this.projectsService.createProject(req.user.sub, teamId, createProjectDto);
  }
}
