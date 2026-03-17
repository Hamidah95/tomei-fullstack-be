import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './create-todo.dto';
import { UpdateTodoDto } from './update-todo.dto';

@Controller('todos')
export class TodoController {
    constructor(private todoService: TodoService) {}

    @Get()
    getAllTodos() {
        return this.todoService.findAll();
    }   

    @Post()
    createTodo(@Body() createTodoDto: CreateTodoDto) {
        return this.todoService.create(createTodoDto);
    }

    @Put(':id')
    updateTodo(@Param('id') id: number, @Body() updateTodoDto: UpdateTodoDto) {
        return this.todoService.update(id, updateTodoDto);
    }

    @Delete(':id')
    deleteTodo(@Param('id') id: number) {
        return this.todoService.delete(id);
    }
}
