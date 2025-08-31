import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="todo-stats">
      <div class="stats-info">
        <span class="stat-item">
          <strong>全体:</strong> {{ totalCount }}
        </span>
        <span class="stat-item">
          <strong>未完了:</strong> {{ activeCount }}
        </span>
        <span class="stat-item">
          <strong>完了:</strong> {{ completedCount }}
        </span>
      </div>
      
      @if (completedCount > 0) {
        <button 
          (click)="onClearCompleted()"
          class="clear-btn">
          完了済みを削除
        </button>
      }
    </div>
  `,
  styles: [`
    .todo-stats {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-top: 24px;
    }

    .stats-info {
      display: flex;
      gap: 16px;
    }

    .stat-item {
      font-size: 14px;
      color: #475569;
    }

    .stat-item strong {
      color: #1e293b;
    }

    .clear-btn {
      padding: 8px 16px;
      background: #ef4444;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .clear-btn:hover {
      background: #dc2626;
    }

    @media (max-width: 640px) {
      .todo-stats {
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }

      .stats-info {
        justify-content: space-around;
      }
    }
  `]
})
export class TodoStatsComponent {
  @Input({ required: true }) totalCount!: number;
  @Input({ required: true }) activeCount!: number;
  @Input({ required: true }) completedCount!: number;
  @Output() clearCompleted = new EventEmitter<void>();

  onClearCompleted(): void {
    this.clearCompleted.emit();
  }
}
