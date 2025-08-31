import { Injectable, signal, computed } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos = signal<Todo[]>([
    {
      id: 1,
      title: 'Angular TODO アプリの作成',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      title: 'TypeScript の学習',
      completed: true,
      createdAt: new Date()
    }
  ]);

  private nextId = signal(3);

  // パブリックリードオンリーシグナル
  readonly allTodos = this.todos.asReadonly();
  
  // 計算されたシグナル
  readonly activeTodos = computed(() => 
    this.todos().filter(todo => !todo.completed)
  );
  
  readonly completedTodos = computed(() => 
    this.todos().filter(todo => todo.completed)
  );
  
  readonly todoCount = computed(() => this.todos().length);
  readonly activeCount = computed(() => this.activeTodos().length);
  readonly completedCount = computed(() => this.completedTodos().length);

  addTodo(title: string): void {
    if (title.trim()) {
      const newTodo: Todo = {
        id: this.nextId(),
        title: title.trim(),
        completed: false,
        createdAt: new Date()
      };
      
      this.todos.update(todos => [...todos, newTodo]);
      this.nextId.update(id => id + 1);
    }
  }

  toggleTodo(id: number): void {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  deleteTodo(id: number): void {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }

  updateTodo(id: number, title: string): void {
    if (title.trim()) {
      this.todos.update(todos =>
        todos.map(todo =>
          todo.id === id ? { ...todo, title: title.trim() } : todo
        )
      );
    }
  }

  clearCompleted(): void {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
  }
}
