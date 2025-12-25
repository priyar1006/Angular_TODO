import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todos as TodoModel } from '../../../../Todos';
import { TodosItem } from '../todos-item/todos-item';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, TodosItem],
  templateUrl: './todos.html',
  styleUrls: ['./todos.css'],
})
export class Todos {
  @Input() todos: TodoModel[] = [];
  @Output() delete = new EventEmitter<TodoModel>();
  @Output() toggle = new EventEmitter<TodoModel>();

  deleteTodo(todo: TodoModel) {
    this.delete.emit(todo);
  }

  toggleTodo(todo: TodoModel) {
    this.toggle.emit(todo);
  }
}
