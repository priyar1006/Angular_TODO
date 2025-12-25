import { Component, OnInit } from '@angular/core';
import { Todos } from './MyComponents/todos/todos';
import { AddTodos } from './MyComponents/add-todos/add-todos';
import { Todos as TodoModel } from '../../Todos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Todos, AddTodos],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  todos: TodoModel[] = [];
  filteredTodos: TodoModel[] = [];
  currentFilter: string = 'all';

  ngOnInit() {
    const storedTodos = localStorage.getItem('todos');
    if (storedTodos) {
      this.todos = JSON.parse(storedTodos);
    } else {
      this.todos = [
        new TodoModel(1, 'First Todo', 'This is the first todo item', true),
        new TodoModel(2, 'Second Todo', 'This is the second todo item', false),
        new TodoModel(3, 'Third Todo', 'This is the third todo item', true)
      ];
    }
    this.filterTodos();
  }

  setFilter(filter: string) {
    this.currentFilter = filter;
    this.filterTodos();
  }

  private filterTodos() {
    switch (this.currentFilter) {
      case 'active':
        this.filteredTodos = this.todos.filter(todo => todo.active);
        break;
      case 'completed':
        this.filteredTodos = this.todos.filter(todo => !todo.active);
        break;
      default:
        this.filteredTodos = this.todos;
    }
  }

  private saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  addTodo(todo: TodoModel) {
    this.todos = [...this.todos, todo];
    this.saveToLocalStorage();
    this.filterTodos();
  }

  deleteTodo(todo: TodoModel) {
    this.todos = this.todos.filter(t => t !== todo);
    this.saveToLocalStorage();
    this.filterTodos();
  }

  toggleTodo(todo: TodoModel) {
    this.todos = this.todos.map(t => t === todo ? { ...t, active: !t.active } : t);
    this.saveToLocalStorage();
    this.filterTodos();
  }
}
