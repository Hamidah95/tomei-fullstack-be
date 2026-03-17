import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './todo.entity';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './create-todo.dto';
import { UpdateTodoDto } from './update-todo.dto';

@Injectable()
export class TodoService {

    constructor(
        @InjectRepository(Todo) 
        private repo: Repository<Todo>
    ) {}

    findAll(){
        return this.repo.find({
            order:{created_at:'DESC'}
        })
    }

    create(createTodoDto: CreateTodoDto) {
        const todo = this.repo.create(createTodoDto);
        return this.repo.save(todo);
    }

    async update(id:number, updateTodoDto: UpdateTodoDto){
        await this.repo.update(id, updateTodoDto);
        return this.repo.findOneBy({id});
    }

    async delete(id:number){
        await this.repo.delete(id);
        return { message: 'Todo deleted successfully' };
    }
}
