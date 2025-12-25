import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todos as TodoModel } from '../../../../Todos';

@Component({
  selector: 'app-add-todos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-todos.html',
  styleUrls: ['./add-todos.css'],
})
export class AddTodos {
  @Output() addTodo = new EventEmitter<TodoModel>();

  title: string = '';
  desc: string = '';
  active: boolean = true;

  onSubmit() {
    if (this.title.trim()) {
      const newTodo = new TodoModel(Date.now(), this.title, this.desc, this.active);
      this.addTodo.emit(newTodo);
      this.title = '';
      this.desc = '';
      this.active = true;
    }
  }
}
