import { IsNotEmpty, MinLength } from "class-validator";

export class CreateUserDto{
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @MinLength(4)
  password: string
}