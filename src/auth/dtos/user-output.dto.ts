import { IsNotEmpty } from "class-validator";

export class UserOutputDto {
  @IsNotEmpty()
  id: number;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  email: string;
}