import { HttpException, HttpStatus } from "@nestjs/common";

export class TaskListNoExisteException extends HttpException{
  constructor(){
    super('La lista de tareas no existe', HttpStatus.NOT_FOUND);
  }
}