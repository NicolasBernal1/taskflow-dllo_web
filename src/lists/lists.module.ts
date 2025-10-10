import { Module } from '@nestjs/common';
import { ListsService } from './lists.service';
import { ListsController } from './lists.controller';
import { TaskList } from './entities/task-list.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([TaskList])],
  providers: [ListsService],
  controllers: [ListsController]
})
export class ListsModule {}
