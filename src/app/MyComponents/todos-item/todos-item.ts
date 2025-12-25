import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todos as TodoModel } from '../../../../Todos';

@Component({
  selector: 'app-todos-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todos-item.html',
  styleUrls: ['./todos-item.css'],
})
export class TodosItem {
  @Input() todo!: TodoModel;
  @Output() delete = new EventEmitter<TodoModel>();
  @Output() toggle = new EventEmitter<TodoModel>();
}