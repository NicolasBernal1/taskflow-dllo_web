import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { TeamMember } from './entities/team-member.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([TeamMember, Team]), UsersModule],
  providers: [TeamsService],
  controllers: [TeamsController],
  exports: [TeamsService, TypeOrmModule]
})
export class TeamsModule {}
