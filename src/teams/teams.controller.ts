import { Body, Controller, Post, UseGuards, Request, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dtos/create-team.dto';
import { MemberDto } from './dtos/member.dto'
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { TeamLeaderGuard } from './guards/team-leader/team-leader.guard';
import { TeamOutputDto } from './dtos/team-output.dto';
import { MemberAddedOutputDto } from './dtos/member-added-output.dto';
import { MemberDeletedOutputDto } from './dtos/member-deleted-output.dto';


@Controller('teams')
@UseGuards(AuthGuard('jwt'))
export class TeamsController {
  constructor(private readonly teamService: TeamsService){}

  @Post()
  create(@Request() req, @Body() createTeamDto: CreateTeamDto): Promise<BaseResponseDto<TeamOutputDto>>{
    return this.teamService.createTeam(req.user.sub, createTeamDto);
  }

  @UseGuards(TeamLeaderGuard)
  @Post(':id/add_member') //id del equipo
  addMember(@Request() req, @Param('id', ParseIntPipe) teamId: number, @Body() memberDto: MemberDto): Promise<BaseResponseDto<MemberAddedOutputDto>>{
    return this.teamService.addMember(req.user.sub, teamId, memberDto.id)
  }

  @UseGuards(TeamLeaderGuard)
  @Delete(':id/delete_member') //id del equipo
  deleteMember(@Request() req, @Param('id') teamId: number, @Body() memberDto: MemberDto): Promise<BaseResponseDto<MemberDeletedOutputDto>>{
    return this.teamService.deleteMember(req.user.sub, teamId, memberDto.id);
  }
}
