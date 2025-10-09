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

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>
  ){}

  async createProject(userId: number, teamId: number, createProjectDto: CreateProjectDto): Promise<BaseResponseDto<null>>{
    const team = await this.teamRepository.findOne({ where: { id: teamId } });
    if(!team){
      throw new TeamNoExisteException();
    }

    const member = await this.teamMemberRepository.findOne({ where: { team: { id: teamId }, user: { id: userId } } })
    if(member){
      throw new MemberNotExistsException();
    }

    const project = this.projectRepository.create({
      description: createProjectDto.description,
      name: createProjectDto.name,
      team: team
    })

    await this.projectRepository.save(project);

    return {
      status: 200,
      message: 'Proyecto creado con exito'
    }
  }

}
