import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TeamNoExisteException } from 'src/common/exceptions/team-no-existe.exception';
import { Team } from 'src/teams/entities/team.entity';
import { NotTeamOwnerException } from 'src/teams/exceptions/not-team-owner.exception';
import { Repository } from 'typeorm';

@Injectable()
export class TeamLeaderGuard implements CanActivate {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>){}

  async canActivate(context: ExecutionContext): Promise<boolean>{
    const request = context.switchToHttp().getRequest();
    const userId = request.user.sub;
    const teamId = Number(request.params.id)

    if(!teamId){
      throw new TeamNoExisteException();
    }

    const team = await this.teamRepository.findOne({
      where: { id: teamId },
      relations: ['owner']
    });

    if(!team){
      throw new TeamNoExisteException();
    }

    if(team.owner.id !== userId){
      throw new NotTeamOwnerException();
    }

    return true;
  }
}
