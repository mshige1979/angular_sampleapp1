import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TodoService } from './services/todo.service';
import { TodoFormComponent } from './components/todo-form.component';
import { TodoListComponent } from './components/todo-list.component';
import { TodoStatsComponent } from './components/todo-stats.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    CommonModule, 
    TodoFormComponent, 
    TodoListComponent, 
    TodoStatsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TODO管理アプリ');

  constructor(protected todoService: TodoService) {}

  onAddTodo(title: string): void {
    this.todoService.addTodo(title);
  }

  onToggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  onDeleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  onUpdateTodo(event: { id: number; title: string }): void {
    this.todoService.updateTodo(event.id, event.title);
  }

  onClearCompleted(): void {
    this.todoService.clearCompleted();
  }
}
