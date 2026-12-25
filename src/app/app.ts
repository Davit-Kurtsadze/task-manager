import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Task } from './task.model';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tasks: Task[] = [];
  categories: string[] = [];
  selectedCategory: string = 'All';
  newTaskTitle: string = '';
  newTaskCategory: string = 'Uncategorized';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadCategories();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  loadCategories(): void {
    this.categories = this.taskService.getCategories();
  }

  addTask(): void {
    if (this.newTaskTitle.trim()) {
      this.taskService.addTask(this.newTaskTitle.trim(), this.newTaskCategory);
      this.newTaskTitle = '';
      this.loadTasks();
      this.loadCategories();
    }
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.loadTasks();
    this.loadCategories();
  }

  get filteredTasks(): Task[] {
    if (this.selectedCategory === 'All') {
      return this.tasks;
    }
    return this.tasks.filter(task => task.category === this.selectedCategory);
  }
}