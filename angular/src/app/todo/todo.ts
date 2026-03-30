import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../proxy/todo.service'; // Servis adresi
import { TodoItemDto } from '../proxy/models';       // Model adresi

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.scss',
})
export class Todo implements OnInit {
  todoItems: TodoItemDto[] = [];
  newTodoText: string = '';

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.getList();
  }

  getList() {
    // getList metodunu servis içindeki gibi parantezlerle çağırıyoruz
    this.todoService.getList().subscribe((response) => {
      this.todoItems = response;
    });
  }

  create() {
    if (this.newTodoText && this.newTodoText.trim()) {
      this.todoService.create({
  text: this.newTodoText,
  description: '', // Boş gönderebilirsin
  deadline: undefined 
}).subscribe(() => {
  // ... diğer kodlar
});
        this.newTodoText = '';
        this.getList();
      };
    }
  }
