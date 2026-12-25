import { Injectable } from '@angular/core';
import { Task } from '../task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Get a new helmet', category: 'Uncategorized', completed: false },
    { id: 2, title: 'Purchase Milk & Corn Flakes', category: 'Groceries', completed: false },
    { id: 3, title: 'Pay mortgage', category: 'Payments', completed: false },
    { id: 4, title: 'Complete Assignments', category: 'College', completed: false },
    { id: 5, title: 'Replace laptop\'s screen', category: 'Uncategorized', completed: false }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(title: string, category: string): void {
    const newTask: Task = {
      id: this.tasks.length + 1,
      title: title,
      category: category,
      completed: false
    };
    this.tasks.push(newTask);
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  getCategories(): string[] {
    const categories = this.tasks.map(task => task.category);
    return ['All', ...new Set(categories)];
  }
}