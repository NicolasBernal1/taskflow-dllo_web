import { HttpException, HttpStatus } from "@nestjs/common";

export class UserExistsInTeamException extends HttpException{
  constructor(){
    super('Usuario ya pertenece al equipo', HttpStatus.UNAUTHORIZED);
  }
}