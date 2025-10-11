import { IsNotEmpty } from "class-validator";
import { UserOutputDto } from "src/auth/dtos/user-output.dto";
import { TeamOutputDto } from "./team-output.dto";

export class MemberDeletedOutputDto {
  @IsNotEmpty()
  member: UserOutputDto;

  @IsNotEmpty()
  team: TeamOutputDto;
}