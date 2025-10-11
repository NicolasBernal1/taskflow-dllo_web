import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dtos/create-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TeamMember } from 'src/teams/entities/team-member.entity';
import { Repository } from 'typeorm';
import { MemberNotExistsException } from 'src/common/exceptions/member-no-exists.exception';
import { Project } from 'src/projects/entities/project.entity';
import { ProjectNotBelongsException } from './exceptions/project-no-belongs.exception';
import { Task } from './entities/task.entity';
import { TaskAssignment } from './entities/task-assignment.entity';
import { User } from 'src/users/entities/user.entity';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { MoveTaskDto } from './dtos/move-task.dto';
import { TaskNoExistsException } from './exceptions/task-no-exists.exception';
import { TaskListNoExisteException } from './exceptions/list-no-exists.exception';
import { TaskStatus } from 'src/common/task-status.enum';
import { TaskCreatedOutputDto } from './dtos/task-created-output.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(TaskAssignment)
    private readonly taskAssignmentRepository: Repository<TaskAssignment>
  ){}

  async create(userId: number, teamId: number, projectId: number, createTaskDto: CreateTaskDto): Promise<BaseResponseDto<TaskCreatedOutputDto>>{
    const member = await this.teamMemberRepository.findOne({
      where: { team: { id:teamId }, user: { id: userId } }, relations: ['team', 'user']
    });

    if(!member){
      throw new MemberNotExistsException();
    }

    const project = await this.projectRepository.findOne({
      where: { id: projectId, team: { id: teamId } }, relations: ['taskLists']
    });

    if(!project){
      throw new ProjectNotBelongsException();
    }

    const taskList = project.taskLists.find((list) => list.type === (createTaskDto.status ?? TaskStatus.TO_DO));

    const task = this.taskRepository.create({
      description: createTaskDto.description,
      status: createTaskDto.status,
      taskList: taskList,
      title: createTaskDto.title
    });
    await this.taskRepository.save(task);

    const assignedUserId = createTaskDto.userAssigned.id ?? userId;

    const assignedMember = await this.teamMemberRepository.findOne({
      where: { team: { id: teamId }, user: { id: assignedUserId } },
      relations: ['team', 'user']
    });


    if(!assignedMember){
      throw new MemberNotExistsException();
    }

    const assignment = this.taskAssignmentRepository.create({
      task: task,
      user: { id: assignedUserId } as User
    });

    await this.taskAssignmentRepository.save(assignment);

    
    return {
      status: 201,
      message: 'Tarea creada con exito',
      data: {
        id: task.id,
        title: task.title,
        description: task.description ?? '',
        status: task.status,
        project: {
            id: project.id,
            name: project.name,
            description: project.description ?? ''
        }
      }
    }
  }

  async moveTask(userId: number, teamId: number, projectId: number, moveTaskDto: MoveTaskDto): Promise<BaseResponseDto<null>>{
    const member = await this.teamMemberRepository.findOne({
      where: { user: { id: userId }, team: { id: teamId } }
    });

    if(!member){
      throw new MemberNotExistsException();
    }

    const project = await this.projectRepository.findOne({
      where: { id: projectId, team: { id: teamId } },
      relations: ['taskLists', 'taskLists.tasks']
    })

    if(!project){
      throw new ProjectNotBelongsException();
    }

    const task = project.taskLists.flatMap(list => list.tasks).find(task => task.id === moveTaskDto.taskId);

    if(!task){
      throw new TaskNoExistsException();
    }
    const newList = project.taskLists.find(list => list.type === moveTaskDto.newStatus);

    if(!newList){
      throw new TaskListNoExisteException();
    }

    task.status = moveTaskDto.newStatus;
    task.taskList = newList;

    await this.taskRepository.save(task);

    return {
      status: 200,
      message: 'Tarea movida con exito'
    }
  }
}
