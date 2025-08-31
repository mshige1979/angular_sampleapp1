import { Component, Input, Output, EventEmitter, signal, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../models/todo.model';
import { TodoItemComponent } from './todo-item.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  template: `
    <div class="todo-list">
      <div class="filter-tabs">
        <button 
          [class.active]="filter() === 'all'"
          (click)="setFilter('all')"
          class="filter-btn">
          すべて ({{ todos.length }})
        </button>
        <button 
          [class.active]="filter() === 'active'"
          (click)="setFilter('active')"
          class="filter-btn">
          未完了 ({{ activeTodos.length }})
        </button>
        <button 
          [class.active]="filter() === 'completed'"
          (click)="setFilter('completed')"
          class="filter-btn">
          完了済み ({{ completedTodos.length }})
        </button>
      </div>

      <div class="todo-items">
        @if (filteredTodos().length === 0) {
          <div class="empty-state">
            @if (filter() === 'all') {
              <p>TODOがありません。新しいTODOを追加してください。</p>
            } @else if (filter() === 'active') {
              <p>未完了のTODOはありません。</p>
            } @else {
              <p>完了済みのTODOはありません。</p>
            }
          </div>
        } @else {
          @for (todo of filteredTodos(); track todo.id) {
            <app-todo-item
              [todo]="todo"
              (toggle)="onToggle($event)"
              (delete)="onDelete($event)"
              (update)="onUpdate($event)">
            </app-todo-item>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    .todo-list {
      margin-top: 24px;
    }

    .filter-tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }

    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #e5e7eb;
      background: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s ease;
    }

    .filter-btn:hover {
      border-color: #d1d5db;
    }

    .filter-btn.active {
      background: #3b82f6;
      border-color: #3b82f6;
      color: white;
    }

    .todo-items {
      min-height: 200px;
    }

    .empty-state {
      text-align: center;
      padding: 48px 24px;
      color: #6b7280;
    }

    .empty-state p {
      margin: 0;
      font-size: 16px;
    }

    @media (max-width: 640px) {
      .filter-tabs {
        flex-direction: column;
      }

      .filter-btn {
        text-align: center;
      }
    }
  `]
})
export class TodoListComponent implements OnInit, OnChanges {
  @Input({ required: true }) todos!: Todo[];
  @Output() toggle = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() update = new EventEmitter<{ id: number; title: string }>();

  filter = signal<'all' | 'active' | 'completed'>('all');

  get activeTodos(): Todo[] {
    return this.todos.filter(todo => !todo.completed);
  }

  get completedTodos(): Todo[] {
    return this.todos.filter(todo => todo.completed);
  }

  filteredTodos = signal<Todo[]>([]);

  ngOnInit(): void {
    this.updateFilteredTodos();
  }

  ngOnChanges(): void {
    this.updateFilteredTodos();
  }

  setFilter(newFilter: 'all' | 'active' | 'completed'): void {
    this.filter.set(newFilter);
    this.updateFilteredTodos();
  }

  private updateFilteredTodos(): void {
    switch (this.filter()) {
      case 'active':
        this.filteredTodos.set(this.activeTodos);
        break;
      case 'completed':
        this.filteredTodos.set(this.completedTodos);
        break;
      default:
        this.filteredTodos.set(this.todos);
    }
  }

  onToggle(id: number): void {
    this.toggle.emit(id);
  }

  onDelete(id: number): void {
    this.delete.emit(id);
  }

  onUpdate(event: { id: number; title: string }): void {
    this.update.emit(event);
  }
}
