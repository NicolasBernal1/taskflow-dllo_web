import { HttpException, HttpStatus } from "@nestjs/common";

export class TeamNoExisteException extends HttpException{
  constructor(){
    super('El equipo no existe', HttpStatus.NOT_FOUND);
  }
}