import { Injectable } from '@nestjs/common';
import { CreateProjectDto } from './dtos/create-project.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Team } from 'src/teams/entities/team.entity';
import { Repository } from 'typeorm';
import { TeamNoExisteException } from 'src/common/exceptions/team-no-existe.exception';
import { TeamMember } from 'src/teams/entities/team-member.entity';
import { MemberNotExistsException } from 'src/common/exceptions/member-no-exists.exception';
import { Project } from './entities/project.entity';
import { TaskList } from 'src/lists/entities/task-list.entity';
import { TaskStatus } from 'src/common/task-status.enum';
import { ProjectCreatedOutputDto } from './dtos/project-created-output.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(TaskList)
    private readonly taskListRepository: Repository<TaskList>
  ){}

  async createProject(userId: number, teamId: number, createProjectDto: CreateProjectDto): Promise<BaseResponseDto<ProjectCreatedOutputDto>>{
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    
    if(!team){
      throw new TeamNoExisteException();
    }

    const member = await this.teamMemberRepository.findOne({ where: { team: { id: teamId }, user: { id: userId } } })
    
    if(!member){
      throw new MemberNotExistsException();
    }

    const project = this.projectRepository.create({
      description: createProjectDto.description,
      name: createProjectDto.name,
      team: team
    })

    await this.projectRepository.save(project);

    const lists = Object.values(TaskStatus).map((status) => {
      const list = this.taskListRepository.create({
        project: project,
        type: status
      });
      return list;
    })

    await this.taskListRepository.save(lists);

    return {
      status: 201,
      message: 'Proyecto creado con exito',
      data: {
        team: {
          id: team.id,
          name: team.name,
          description: team.description ?? ''
        },
        project: {
          id: project.id,
          name: project.name,
          description: project.description ?? ''
        }
      }
    }
  }

}
