import { HttpException, HttpStatus } from "@nestjs/common";

export class ProjectNotBelongsException extends HttpException{
  constructor(){
    super('El proyecto no existe en el grupo', HttpStatus.NOT_FOUND);
  }
}