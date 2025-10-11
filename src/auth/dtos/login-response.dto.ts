import { IsNotEmpty } from "class-validator";
import { UserOutputDto } from "./user-output.dto";

export class LoginResponseDto {
  @IsNotEmpty()
  token: string;

  @IsNotEmpty()
  user: UserOutputDto;
}