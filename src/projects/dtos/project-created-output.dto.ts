import { IsNotEmpty, IsOptional } from "class-validator";
import { TeamOutputDto } from "src/teams/dtos/team-output.dto";

export class ProjectCreatedOutputDto {
  @IsNotEmpty()
  team: TeamOutputDto;

  @IsOptional()
  project: {
    id: number,
    name: string,
    description: string
  }
}