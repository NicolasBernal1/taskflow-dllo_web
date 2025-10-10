import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { Project } from './entities/project.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeamsModule } from 'src/teams/teams.module';
import { Team } from 'src/teams/entities/team.entity';
import { TeamMember } from 'src/teams/entities/team-member.entity';
import { TaskList } from 'src/lists/entities/task-list.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Project, Team, TeamMember, TaskList]), TeamsModule],
  providers: [ProjectsService],
  controllers: [ProjectsController],
  exports: [ProjectsService, TypeOrmModule]
})
export class ProjectsModule {}
