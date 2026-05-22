import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Todo, Priority } from './todo.model';
import { TodoStatsComponent } from './todo-stats.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoStatsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  todos = signal<Todo[]>([]);
  filter = signal<'all' | 'active' | 'completed'>('all');
  loading = signal(false);
  error = signal('');
  showStats = signal(false);

  newTitle = '';
  newPriority: Priority = 'medium';
  editingTodo: Todo | null = null;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.loading.set(true);
    this.error.set('');
    this.todoService.getAll().subscribe({
      next: (data) => {
        this.todos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load todos. Make sure the backend is running on port 8080.');
        this.loading.set(false);
      }
    });
  }

  activeTodos() {
    return this.todos().filter(t => !t.completed);
  }

  completedTodos() {
    return this.todos().filter(t => t.completed);
  }

  filteredTodos() {
    const f = this.filter();
    if (f === 'active') return this.activeTodos();
    if (f === 'completed') return this.completedTodos();
    return this.todos();
  }

  setFilter(f: 'all' | 'active' | 'completed') {
    this.filter.set(f);
  }

  addTodo(): void {
    if (!this.newTitle.trim()) return;
    const todo: Todo = { title: this.newTitle.trim(), completed: false, priority: this.newPriority };
    this.todoService.create(todo).subscribe({
      next: (created) => {
        this.todos.update(list => [...list, created]);
        this.newTitle = '';
      },
      error: () => this.error.set('Failed to create todo.')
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
    this.todoService.update(updated.id!, updated).subscribe({
      next: (saved) => {
        this.todos.update(list => list.map(t => t.id === saved.id ? saved : t));
        this.cancelEdit();
      },
      error: () => this.error.set('Failed to update todo.')
    });
  }

  cancelEdit(): void {
    this.editingTodo = null;
    this.newTitle = '';
    this.newPriority = 'medium';
  }

  toggleComplete(todo: Todo): void {
    const updated: Todo = { ...todo, completed: !todo.completed };
    this.todoService.update(todo.id!, updated).subscribe({
      next: (saved) => {
        this.todos.update(list => list.map(t => t.id === saved.id ? saved : t));
      },
      error: () => this.error.set('Failed to update todo.')
    });
  }

  deleteTodo(id: number): void {
    this.todoService.delete(id).subscribe({
      next: () => {
        this.todos.update(list => list.filter(t => t.id !== id));
      },
      error: () => this.error.set('Failed to delete todo.')
    });
  }

  deleteCompleted(): void {
    const completed = this.completedTodos();
    completed.forEach(todo => this.deleteTodo(todo.id!));
  }
}
