import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo } from '../models/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-item" [class.completed]="todo.completed">
      <div class="todo-content">
        <input 
          type="checkbox" 
          [checked]="todo.completed"
          (change)="onToggle()"
          class="todo-checkbox">
        
        @if (isEditing()) {
          <input 
            type="text" 
            [(ngModel)]="editTitle"
            (keyup.enter)="saveEdit()"
            (keyup.escape)="cancelEdit()"
            (blur)="saveEdit()"
            class="todo-edit-input"
            #editInput>
        } @else {
          <span 
            class="todo-title"
            [class.completed]="todo.completed"
            (dblclick)="startEdit()">
            {{ todo.title }}
          </span>
        }
      </div>
      
      <div class="todo-actions">
        @if (!isEditing()) {
          <button 
            (click)="startEdit()"
            class="edit-btn"
            title="編集">
            ✏️
          </button>
        }
        <button 
          (click)="onDelete()"
          class="delete-btn"
          title="削除">
          🗑️
        </button>
      </div>
    </div>
  `,
  styles: [`
    .todo-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      margin-bottom: 8px;
      background: white;
      transition: all 0.2s ease;
    }

    .todo-item:hover {
      border-color: #d1d5db;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .todo-item.completed {
      background: #f9fafb;
      opacity: 0.7;
    }

    .todo-content {
      display: flex;
      align-items: center;
      flex: 1;
      gap: 12px;
    }

    .todo-checkbox {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }

    .todo-title {
      flex: 1;
      font-size: 16px;
      line-height: 1.5;
      cursor: pointer;
    }

    .todo-title.completed {
      text-decoration: line-through;
      color: #6b7280;
    }

    .todo-edit-input {
      flex: 1;
      padding: 4px 8px;
      border: 2px solid #3b82f6;
      border-radius: 4px;
      font-size: 16px;
      outline: none;
    }

    .todo-actions {
      display: flex;
      gap: 8px;
    }

    .edit-btn, .delete-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 16px;
      transition: background-color 0.2s ease;
    }

    .edit-btn:hover {
      background: #f3f4f6;
    }

    .delete-btn:hover {
      background: #fef2f2;
    }
  `]
})
export class TodoItemComponent {
  @Input({ required: true }) todo!: Todo;
  @Output() toggle = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() update = new EventEmitter<{ id: number; title: string }>();

  isEditing = signal(false);
  editTitle = '';

  onToggle(): void {
    this.toggle.emit(this.todo.id);
  }

  onDelete(): void {
    this.delete.emit(this.todo.id);
  }

  startEdit(): void {
    this.editTitle = this.todo.title;
    this.isEditing.set(true);
  }

  saveEdit(): void {
    if (this.editTitle.trim()) {
      this.update.emit({ id: this.todo.id, title: this.editTitle });
    }
    this.isEditing.set(false);
  }

  cancelEdit(): void {
    this.editTitle = this.todo.title;
    this.isEditing.set(false);
  }
}
