import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Team } from "./team.entity";
import { TeamRole } from "src/common/team-role.enum";

@Entity()
export class TeamMember {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type:'enum', enum: TeamRole, default: TeamRole.MEMBER })
  role: TeamRole;

  @ManyToOne(() => User, (user) => user.teamMembers, { onDelete: "CASCADE" })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Team, (team) => team.teamMembers, { onDelete: "CASCADE" })
  @JoinColumn({ name: 'team_id' })
  team: Team;
}