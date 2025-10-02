import { Component } from '@angular/core';
import { InputComponent } from './input/input.component';
import { ListComponent, Task } from './list/list.component';
import { FilterComponent } from './filter/filter.component';

type FilterKind = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InputComponent, ListComponent, FilterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  tasks: Task[] = [];
  currentFilter: FilterKind = 'all';
  title: string = '';

  get visibleTasks(): Task[] {
    if (this.currentFilter === 'completed') {
      return this.tasks.filter(task => task.completed);
    }
    if (this.currentFilter === 'active') {
      return this.tasks.filter(task => !task.completed);
    }
    return this.tasks;
  }

  handleTaskAdded(text: string): void {
    const trimmedText = text.trim();
    if (!trimmedText) {
      return;
    }
    this.tasks.push({ text: trimmedText, completed: false });
  }

  handleTaskToggled(visibleIndex: number): void {
    const task = this.visibleTasks[visibleIndex];
    if (!task) {
      return;
    }
    task.completed = !task.completed;
  }

  handleFilterChanged(filter: FilterKind): void {
    this.currentFilter = filter;
  }
}
