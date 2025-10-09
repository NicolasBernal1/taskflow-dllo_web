import { Body, Controller, Post, UseGuards, Request, Param, Delete } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dtos/create-team.dto';
import { MemberDto } from './dtos/member.dto'

@Controller('teams')
@UseGuards(AuthGuard('jwt'))
export class TeamsController {
  constructor(private readonly teamService: TeamsService){}

  @Post()
  create(@Request() req, @Body() createTeamDto: CreateTeamDto){
    return this.teamService.createTeam(req.user.sub, createTeamDto);
  }

  @Post('add_member/:id')
  addMember(@Request() req, @Param('id') teamId: number, @Body() memberDto: MemberDto){
    return this.teamService.addMember(req.user.sub, teamId, memberDto.id)
  }

  @Delete('/delete_member/:id')
  deleteMember(@Request() req, @Param('id') teamId: number, @Body() memberDto: MemberDto){
    return this.teamService.deleteMember(req.user.sub, teamId, memberDto.id);
  }
}
