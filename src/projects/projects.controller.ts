import { Body, Controller, Param, ParseIntPipe, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateProjectDto } from './dtos/create-project.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { ProjectsService } from './projects.service';

@UseGuards(AuthGuard('jwt'))
@Controller('teams/:teamId/projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService){}

  @Post()
  createProject(@Request() req, @Param('teamId', ParseIntPipe) teamId: number, @Body() createProjectDto: CreateProjectDto): Promise<BaseResponseDto<null>>{
    return this.projectsService.createProject(req.user.sub, teamId, createProjectDto);
  }
}
