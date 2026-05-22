import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, AsyncPipe, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { TodoService } from './todo.service';
import { Todo, Priority } from './todo.model';
import { TodoStatsComponent } from './todo-stats.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AsyncPipe, FormsModule, TodoStatsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  private todos$$ = new BehaviorSubject<Todo[]>([]);
  private filter$$ = new BehaviorSubject<'all' | 'active' | 'completed'>('all');
  private loading$$ = new BehaviorSubject<boolean>(false);
  private error$$ = new BehaviorSubject<string>('');
  showStats$$ = new BehaviorSubject<boolean>(false);

  activeTodos$ = this.todos$$.pipe(map(todos => todos.filter(t => !t.completed)));
  completedTodos$ = this.todos$$.pipe(map(todos => todos.filter(t => t.completed)));

  vm$ = combineLatest({
    todos: this.todos$$,
    filter: this.filter$$,
    loading: this.loading$$,
    error: this.error$$,
    showStats: this.showStats$$,
    active: this.activeTodos$,
    completed: this.completedTodos$,
    filtered: combineLatest([this.todos$$, this.filter$$]).pipe(
      map(([todos, filter]) => {
        if (filter === 'active') return todos.filter(t => !t.completed);
        if (filter === 'completed') return todos.filter(t => t.completed);
        return todos;
      })
    )
  });

  newTitle = '';
  newPriority: Priority = 'medium';
  editingTodo: Todo | null = null;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadTodos(): void {
    this.loading$$.next(true);
    this.error$$.next('');
    this.todoService.getAll().pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.todos$$.next(data);
        this.loading$$.next(false);
      },
      error: () => {
        this.error$$.next('Failed to load todos. Make sure the backend is running on port 8080.');
        this.loading$$.next(false);
      }
    });
  }

  setFilter(f: 'all' | 'active' | 'completed'): void {
    this.filter$$.next(f);
  }

  addTodo(): void {
    if (!this.newTitle.trim()) return;
    const todo: Todo = { title: this.newTitle.trim(), completed: false, priority: this.newPriority };
    this.todoService.create(todo).pipe(takeUntil(this.destroy$)).subscribe({
      next: (created) => {
        this.todos$$.next([...this.todos$$.getValue(), created]);
        this.newTitle = '';
      },
      error: () => this.error$$.next('Failed to create todo.')
    });
  }

  startEdit(todo: Todo): void {
    this.editingTodo = { ...todo };
    this.newTitle = todo.title;
    this.newPriority = todo.priority ?? 'medium';
  }

  saveEdit(): void {
    if (!this.editingTodo || !this.newTitle.trim()) return;
    const updated: Todo = { ...this.editingTodo, title: this.newTitle.trim(), priority: this.newPriority };
    this.todoService.update(updated.id!, updated).pipe(takeUntil(this.destroy$)).subscribe({
      next: (saved) => {
        this.todos$$.next(this.todos$$.getValue().map(t => t.id === saved.id ? saved : t));
        this.cancelEdit();
      },
      error: () => this.error$$.next('Failed to update todo.')
    });
  }

  cancelEdit(): void {
    this.editingTodo = null;
    this.newTitle = '';
    this.newPriority = 'medium';
  }

  toggleComplete(todo: Todo): void {
    const updated: Todo = { ...todo, completed: !todo.completed };
    this.todoService.update(todo.id!, updated).pipe(takeUntil(this.destroy$)).subscribe({
      next: (saved) => {
        this.todos$$.next(this.todos$$.getValue().map(t => t.id === saved.id ? saved : t));
      },
      error: () => this.error$$.next('Failed to update todo.')
    });
  }

  deleteTodo(id: number): void {
    this.todoService.delete(id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.todos$$.next(this.todos$$.getValue().filter(t => t.id !== id));
      },
      error: () => this.error$$.next('Failed to delete todo.')
    });
  }

  deleteCompleted(): void {
    this.todos$$.getValue().filter(t => t.completed).forEach(todo => this.deleteTodo(todo.id!));
  }
}
