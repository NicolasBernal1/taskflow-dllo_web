import { HttpException, HttpStatus } from "@nestjs/common";

export class TaskNoExistsException extends HttpException{
  constructor(){
    super('La tarea no existe', HttpStatus.NOT_FOUND);
  }
}