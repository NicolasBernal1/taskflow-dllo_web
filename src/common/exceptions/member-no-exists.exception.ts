import { HttpException, HttpStatus } from "@nestjs/common";

export class MemberNotExistsException extends HttpException{
  constructor(){
    super('Usuario no pertenece al equipo', HttpStatus.FORBIDDEN);
  }
}