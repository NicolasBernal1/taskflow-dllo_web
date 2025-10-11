import { IsNotEmpty } from "class-validator";
import { UserOutputDto } from "src/auth/dtos/user-output.dto";
import { TeamOutputDto } from "./team-output.dto";

export class MemberAddedOutputDto {
  @IsNotEmpty()
  newMember: UserOutputDto;

  @IsNotEmpty()
  team: TeamOutputDto;
}