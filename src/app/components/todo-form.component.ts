import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (ngSubmit)="onSubmit()" class="todo-form">
      <div class="form-group">
        <input 
          type="text" 
          [(ngModel)]="newTodoTitle"
          name="newTodo"
          placeholder="新しいTODOを入力してください..."
          class="todo-input"
          required>
        <button 
          type="submit" 
          [disabled]="!newTodoTitle.trim()"
          class="add-btn">
          追加
        </button>
      </div>
    </form>
  `,
  styles: [`
    .todo-form {
      margin-bottom: 24px;
    }

    .form-group {
      display: flex;
      gap: 12px;
    }

    .todo-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 16px;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .todo-input:focus {
      border-color: #3b82f6;
    }

    .todo-input::placeholder {
      color: #9ca3af;
    }

    .add-btn {
      padding: 12px 24px;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .add-btn:hover:not(:disabled) {
      background: #2563eb;
    }

    .add-btn:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }
  `]
})
export class TodoFormComponent {
  @Output() addTodo = new EventEmitter<string>();
  
  newTodoTitle = '';

  onSubmit(): void {
    const title = this.newTodoTitle.trim();
    if (title) {
      this.addTodo.emit(title);
      this.newTodoTitle = '';
    }
  }
}
