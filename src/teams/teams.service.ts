import { Injectable } from '@nestjs/common';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { CreateTeamDto } from './dtos/create-team.dto';
import { UsersService } from 'src/users/users.service';
import { UserNotExistsException } from 'src/common/exceptions/user-no-existe.exception';

@Injectable()
export class TeamsService {
  constructor(private readonly usersService: UsersService){}

  async createTeam(owner: number, createTeamDto: CreateTeamDto): Promise<BaseResponseDto<null>>{
    //crear equipo
    return {
      status: 200,
      message: 'Equipo creado con exito'
    }
  }

  async addMember(owner: number, teamId: number, userId: number): Promise<BaseResponseDto<null>>{
    const user = this.usersService.findOneById(userId)
    if(!user){
      throw new UserNotExistsException();
    }
    //anadir miembro al equipo

    return {
      status: 200,
      message: 'Miembro agragado al equipo con exito',
    }
  }

  async deleteMember(owner: number, teamId: number, memberId: number): Promise<BaseResponseDto<null>>{


    return {
      status: 200,
      message: 'Miembro eliminado del equipo con exito'
    }
  }
}
