import { HttpException, HttpStatus } from "@nestjs/common";

export class EmailExisteException extends HttpException{
  constructor(){
    super('Email ya esta registrado', HttpStatus.CONFLICT);
  }
}