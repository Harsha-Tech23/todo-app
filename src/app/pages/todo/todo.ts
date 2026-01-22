import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Task = {
  name: string;
  done: boolean;
};

type FilterType = 'all' | 'completed' | 'pending';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo implements OnInit {
  taskName: string = '';
  tasks: Task[] = [];

  // ✅ Edit feature
  editIndex: number | null = null;
  editTaskName: string = '';

  // ✅ Search + Filter
  searchText: string = '';
  selectedFilter: FilterType = 'all';

  ngOnInit(): void {
    this.loadTasks();
  }

  addTask() {
    if (this.taskName.trim() === '') return;

    this.tasks.push({
      name: this.taskName.trim(),
      done: false
    });

    this.taskName = '';
    this.saveTasks();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);

    if (this.editIndex === index) {
      this.cancelEdit();
    }

    this.saveTasks();
  }

  toggleDone(index: number) {
    this.tasks[index].done = !this.tasks[index].done;
    this.saveTasks();
  }

  clearAll() {
    this.tasks = [];
    this.cancelEdit();
    this.saveTasks();
  }

  // ✅ Edit methods
  startEdit(index: number) {
    this.editIndex = index;
    this.editTaskName = this.tasks[index].name;
  }

  saveEdit() {
    if (this.editIndex === null) return;
    if (this.editTaskName.trim() === '') return;

    this.tasks[this.editIndex].name = this.editTaskName.trim();
    this.cancelEdit();
    this.saveTasks();
  }

  cancelEdit() {
    this.editIndex = null;
    this.editTaskName = '';
  }

  // ✅ Filter button change
  setFilter(filter: FilterType) {
    this.selectedFilter = filter;
  }

  // ✅ Final filtered + searched list
  get filteredTasks(): Task[] {
    let result = this.tasks;

    // filter
    if (this.selectedFilter === 'completed') {
      result = result.filter(t => t.done);
    } else if (this.selectedFilter === 'pending') {
      result = result.filter(t => !t.done);
    }

    // search
    if (this.searchText.trim() !== '') {
      result = result.filter(t =>
        t.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    return result;
  }

  // ✅ Counts
  get totalTasks() {
    return this.tasks.length;
  }

  get completedTasks() {
    return this.tasks.filter(t => t.done).length;
  }

  // ✅ LocalStorage
  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    }
  }
}








