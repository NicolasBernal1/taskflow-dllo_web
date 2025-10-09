import { IsNotEmpty } from "class-validator";

export class MemberDto{
  @IsNotEmpty()
  id: number;
}