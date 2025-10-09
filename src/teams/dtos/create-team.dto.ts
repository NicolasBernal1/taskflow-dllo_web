import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateTeamDto {
  @IsNotEmpty()
  name: string;

  @IsOptional()
  description?: string;
}