import { IsNotEmpty, IsOptional } from "class-validator";
import { UserOutputDto } from "src/auth/dtos/user-output.dto";

export class TeamOutputDto{
  @IsNotEmpty()
  id: number;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  description: string;

  @IsOptional()
  leader?: UserOutputDto;
}