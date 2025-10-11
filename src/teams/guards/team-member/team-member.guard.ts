import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { TeamsService } from 'src/teams/teams.service';

@Injectable()
export class TeamMemberGuard implements CanActivate {
  constructor(private readonly teamsService: TeamsService){}

  async canActivate(context: ExecutionContext): Promise<boolean>{
    const request = context.switchToHttp().getRequest();
    const userId = request.user.sub;
    const teamId = Number(request.params.teamId) || Number(request.body.teamId);

    const isMember = await this.teamsService.isMember(userId, teamId);
    if(isMember){
      return true;
    } else{
      return false
    }
  }
}
