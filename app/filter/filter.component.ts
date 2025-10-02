import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type FilterKind = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [CommonModule],              // для [ngClass]
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css',
})
export class FilterComponent {
  @Input() currentFilter: FilterKind = 'all';
  @Output() filterChanged = new EventEmitter<FilterKind>();

  onFilterClick(value: FilterKind): void {
    if (this.currentFilter !== value) {
      this.currentFilter = value;
      this.filterChanged.emit(value);
    }
  }
}
