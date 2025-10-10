import { HttpException, HttpStatus } from "@nestjs/common";

export class NotTeamOwnerException extends HttpException{
  constructor(){
    super('Usted no es el owner del equipo', HttpStatus.FORBIDDEN);
  }
}