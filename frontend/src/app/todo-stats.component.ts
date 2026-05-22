import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Todo } from './todo.model';

@Component({
  selector: 'app-todo-stats',
  standalone: true,
  templateUrl: './todo-stats.component.html',
  styleUrl: './todo-stats.component.css'
})
export class TodoStatsComponent implements OnChanges, OnDestroy {
  @Input() todos: Todo[] = [];

  total = 0;
  active = 0;
  completed = 0;
  completionPct = 0;
  highCount = 0;
  mediumCount = 0;
  lowCount = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['todos']) {
      console.log('🔄 TodoStatsComponent UPDATED — recalculating stats');
      this.total = this.todos.length;
      this.completed = this.todos.filter(t => t.completed).length;
      this.active = this.total - this.completed;
      this.completionPct = this.total ? Math.round((this.completed / this.total) * 100) : 0;
      this.highCount   = this.todos.filter(t => t.priority === 'high').length;
      this.mediumCount = this.todos.filter(t => t.priority === 'medium').length;
      this.lowCount    = this.todos.filter(t => t.priority === 'low').length;
    }
  }

  ngOnDestroy() {
    console.log('🗑️ TodoStatsComponent DESTROYED — removed from DOM');
  }

  pct(count: number): number {
    return this.total ? Math.round((count / this.total) * 100) : 0;
  }
}
