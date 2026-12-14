import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  private todos: Todo[] = [{
    id: 1,
    text: 'dds',
    done: true,
    createdAt: new Date() 
  }];
  private nextId = 2;

  create(createTodoDto: CreateTodoDto) {
    const todo: Todo = {
      id: this.nextId++,
      text: createTodoDto.text,
      done: false,
      createdAt: new Date()
    };

    this.todos.push(todo);
    return todo;
  }

  findAll(status?: string) {
    if(status === 'active'){
      return this.todos.filter(todo => !todo.done);
    }else if(status === 'done'){
      return this.todos.filter(todo => todo.done === true);
    }else{
      return this.todos;
    }
  }

  findOne(id: number) {
    const todo = this.todos.find(todo => todo.id === id);

    if(!todo){
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = this.todos.find(todo => todo.id === id);

    if(!todo){
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    Object.assign(todo, updateTodoDto);
    return todo;
  }

  remove(id: number) {
    const todo = this.todos.findIndex(todo => todo.id === id);

    if(todo === -1){
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return this.todos.splice(todo, 1)[0];
  }
}
