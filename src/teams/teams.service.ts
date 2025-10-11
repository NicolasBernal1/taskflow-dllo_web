import { Injectable, UnauthorizedException } from '@nestjs/common';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { CreateTeamDto } from './dtos/create-team.dto';
import { UsersService } from 'src/users/users.service';
import { UserNotExistsException } from 'src/common/exceptions/user-no-existe.exception';
import { InjectRepository } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { Repository } from 'typeorm';
import { TeamMember } from './entities/team-member.entity';
import { TeamRole } from 'src/common/team-role.enum';
import { TeamNoExisteException } from 'src/common/exceptions/team-no-existe.exception';
import { UserExistsInTeamException } from 'src/common/exceptions/user-existe-en-equipo.exception';
import { MemberNotExistsException } from 'src/common/exceptions/member-no-exists.exception';
import { TeamOutputDto } from './dtos/team-output.dto';
import { MemberAddedOutputDto } from './dtos/member-added-output.dto';
import { MemberDeletedOutputDto } from './dtos/member-deleted-output.dto';

@Injectable()
export class TeamsService {
  constructor(private readonly usersService: UsersService,
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>
  ){}

  async createTeam(ownerId: number, createTeamDto: CreateTeamDto): Promise<BaseResponseDto<TeamOutputDto>>{
    const owner = await this.usersService.findOneById(ownerId);
    if(!owner){
      throw new UserNotExistsException();
    }

    const team = this.teamRepository.create({
      name: createTeamDto.name,
      description: createTeamDto.description,
      owner: owner
    });

    await this.teamRepository.save(team)

    const newOwner = this.teamMemberRepository.create({
      user: owner,
      team: team,
      role: TeamRole.LEADER
    });

    await this.teamMemberRepository.save(newOwner);

    return {
      status: 201,
      message: 'Equipo creado con exito',
      data: {
        id: team.id,
        name: team.name,
        description: team.description ?? '',
        leader: {
          id: owner.id,
          name: owner.name,
          email: owner.email
        }

      }
    }
  }

  async addMember(ownerId: number, teamId: number, userId: number): Promise<BaseResponseDto<MemberAddedOutputDto>>{
    const team = await this.teamRepository.findOne({ where: { id: teamId }, relations: ['owner'] })
    if(!team){
      throw new TeamNoExisteException();
    }

    if(team.owner.id != ownerId){
      throw new UnauthorizedException('Usted no es dueno de este equipo');
    }



    const user = await this.usersService.findOneById(userId)
    if(!user){
      throw new UserNotExistsException();
    }

    const memberExists = await this.teamMemberRepository.findOne({
      where: { team: { id: teamId }, user: { id: userId } },
    });

    if(memberExists){
      throw new UserExistsInTeamException();
    }
    
    const newMember = this.teamMemberRepository.create({
      role: TeamRole.MEMBER,
      team: team,
      user: user
    });

    await this.teamMemberRepository.save(newMember);

    return {
      status: 201,
      message: 'Miembro agragado al equipo con exito',
      data: {
        newMember: {
          id: user.id,
          name: user.name,
          email: user.email
        },
        team: {
          id: team.id,
          name: team.name,
          description: team.description ?? ''
        }
      }
    }
  }

  async deleteMember(ownerId: number, teamId: number, memberId: number): Promise<BaseResponseDto<MemberDeletedOutputDto>>{
    const team = await this.teamRepository.findOne({ where: { id: teamId }, relations: ['owner'] })
    if(!team){
      throw new TeamNoExisteException();
    }

    if(team.owner.id != ownerId){
      throw new UnauthorizedException('Usted no es dueno de este equipo');
    }


    const member = await this.teamMemberRepository.findOne({
      where: { team: { id: teamId }, user: { id: memberId } },
      relations: ['team', 'user'],
    });

    if(!member){
      throw new MemberNotExistsException();
    }

    await this.teamMemberRepository.remove(member);

    return {
      status: 200,
      message: 'Miembro eliminado del equipo con exito',
      data: {
        member: {
          id: member.user.id,
          name: member.user.name,
          email: member.user.email
        },
        team: {
          id: team.id,
          name: team.name,
          description: team.description ?? ''
        }
      }
    }
  }

  async isMember(userId: number, teamId: number): Promise<boolean>{
    const team = await this.teamMemberRepository.findOne({ where:  { team: { id: teamId }, user: { id: userId }}, relations: ['team', 'user']});

    if(!team){
      return false;
    }else{
      return true;
    }
  }
}
