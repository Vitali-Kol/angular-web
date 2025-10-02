import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  @Output() taskAdded = new EventEmitter<string>();

  addTask(value: string): void {
    const text = value.trim();
    if (!text) return;
    this.taskAdded.emit(text);
  }
}
