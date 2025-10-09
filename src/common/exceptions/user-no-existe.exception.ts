import { HttpException, HttpStatus } from "@nestjs/common";

export class UserNotExistsException extends HttpException{
  constructor(){
    super('Usuario no existe', HttpStatus.NOT_FOUND);
  }
}