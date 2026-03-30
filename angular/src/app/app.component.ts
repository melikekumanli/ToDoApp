import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { TodoService } from './proxy/todo.service'; 
import { TodoItemDto } from './proxy/models'; 

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  template: `
    <div class="app-container" [class.dark-theme]="isDarkMode">
      <div class="glass-card shadow-lg">
        
        <div class="d-flex justify-content-end mb-2">
          <button class="btn-theme-toggle" (click)="toggleDarkMode()" title="Tema Değiştir">
            <i class="fa" [ngClass]="isDarkMode ? 'fa-sun' : 'fa-moon'"></i>
          </button>
        </div>

        <div class="row g-2 mb-4">
          <div class="col-4">
            <div class="stat-box">
              <span class="d-block small opacity-75">Kalan</span>
              <strong class="fs-5">{{ getPendingCount() }}</strong>
            </div>
          </div>
          <div class="col-4">
            <div class="stat-box active-stat">
              <span class="d-block small opacity-75">Biten</span>
              <strong class="fs-5">{{ getCompletedCount() }}</strong>
            </div>
          </div>
          <div class="col-4">
            <div class="stat-box overdue-stat">
              <span class="d-block small opacity-75">Geciken</span>
              <strong class="fs-5">{{ getOverdueCount() }}</strong>
            </div>
          </div>
        </div>

        <header class="text-center mb-4">
          <h1 class="display-6 fw-bold text-mustard" translate="no">Planlayıcım</h1>
        </header>

        <div class="input-section mb-4 p-3 bg-soft rounded-4 border border-theme">
          <div class="search-bar mb-3">
             <i class="fa fa-search me-2 text-muted"></i>
             <input type="text" class="form-control border-0 bg-transparent p-0 shadow-none theme-text" [(ngModel)]="searchText" placeholder="Görevlerde ara...">
          </div>
          
          <input type="text" class="form-control border-0 mb-2 custom-input theme-text fw-bold" [(ngModel)]="newTodoText" placeholder="Görev başlığı nedir?">
          <textarea class="form-control border-0 mb-2 custom-input theme-text" [(ngModel)]="newTodoDescription" placeholder="Detaylı açıklama ekle..." rows="2"></textarea>
          
          <div class="col-12 mt-2 mb-3 text-start">
            <label class="small text-secondary mb-2 d-block fw-bold" style="font-size: 0.75rem;">Kategorilerim</label>
            <div class="d-flex gap-2 flex-wrap align-items-center">
              
              <button *ngFor="let cat of categories" 
                      type="button"
                      class="badge-category-btn"
                      [class.active-cat]="selectedCategoryId === cat.id"
                      [style.border-color]="cat.color"
                      (click)="selectedCategoryId = cat.id">
                <span class="dot" [style.background]="cat.color"></span>
                {{ cat.name }}
              </button>

              <button *ngIf="!showCategoryInput" class="btn-add-cat" (click)="showCategoryInput = true" title="Kategori Ekle">
                <i class="fa fa-plus"></i>
              </button>

              <div *ngIf="showCategoryInput" class="d-flex gap-2 animate-in align-items-center bg-white p-1 rounded-3 shadow-sm border">
                <input type="text" class="form-control form-control-sm border-0 theme-text" 
                       [(ngModel)]="newCategoryName" placeholder="Ad..." style="width: 100px;">
                <input type="color" class="form-control-color border-0" 
                       [(ngModel)]="newCategoryColor" title="Renk Seç">
                <button class="btn btn-sm btn-mustard" (click)="addCategory()">
                  <i class="fa fa-check"></i>
                </button>
                <button class="btn btn-sm btn-light text-danger" (click)="showCategoryInput = false">
                  <i class="fa fa-times"></i>
                </button>
              </div>
            </div>
          </div>

          <div class="row g-2 align-items-end mt-2"> 
            <div class="col-6 text-start">
              <label class="small text-secondary mb-1 ms-1 d-block fw-bold" style="font-size: 0.75rem;">Teslim Tarihi</label>
              <input type="datetime-local" class="form-control border-0 custom-input theme-text" [(ngModel)]="newTodoDeadline">
            </div>
            <div class="col-6 text-start">
              <label class="small text-secondary mb-1 ms-1 d-block fw-bold" style="font-size: 0.75rem;">Önem Derecesi</label>
              <div class="d-flex gap-2">
                <select class="form-select border-0 custom-input theme-text" [(ngModel)]="newPriority">
                  <option [value]="1">Düşük</option>
                  <option [value]="2">Orta</option>
                  <option [value]="3">Yüksek 🔥</option>
                </select>
                <button class="btn btn-mustard px-4 rounded-3 shadow-sm" (click)="create()">
                  <i class="fa fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="tabs-container mb-4 d-flex justify-content-center gap-2">
          <button class="tab-btn" [class.active]="filter === 'all'" (click)="filter = 'all'">Hepsi</button>
          <button class="tab-btn btn-warning-soft" [class.active]="filter === 'overdue'" (click)="filter = 'overdue'">Gecikenler</button>
          <button class="tab-btn btn-success-soft" [class.active]="filter === 'completed'" (click)="filter = 'completed'">Bitenler</button>
        </div>

        <div class="todo-list custom-scroll">
          <div *ngFor="let item of filteredItems" class="todo-card animate-in" 
               [class.completed]="item.isCompleted" 
               [class.overdue]="isOverdue(item)"
               [class.high-priority]="item.priority === 3">
            
            <div class="d-flex align-items-start gap-3">
              <div class="checkbox-container mt-1">
                <input type="checkbox" class="mustard-checkbox" [checked]="item.isCompleted" (change)="toggleComplete(item)">
              </div>
              
              <div class="flex-grow-1 text-start">
                <div class="d-flex align-items-center gap-2 flex-wrap">
                  <h6 class="mb-1 fw-bold task-title theme-text">{{ item.text }}</h6>
                  <span *ngIf="item.categoryName" 
                        class="badge-cat-item" 
                        [style.background]="item.categoryColor + '22'" 
                        [style.color]="item.categoryColor">
                    {{ item.categoryName }}
                  </span>
                  <span *ngIf="item.priority === 3" class="badge-priority">Acil</span>
                </div>
                <p class="text-secondary small mb-2">{{ item.description }}</p>
                <div class="info-badges d-flex gap-2 flex-wrap">
                  <span *ngIf="item.deadline" class="badge-soft theme-text">
                    <i class="fa fa-clock me-1"></i> {{ item.deadline | date:'dd.MM HH:mm' }}
                  </span>
                </div>
              </div>

              <button class="btn-delete-minimal" (click)="delete(item.id!)" title="Sil">
                <i class="fa fa-times"></i>
              </button>
            </div>
          </div>
          
          <div *ngIf="filteredItems.length === 0" class="text-center py-4 opacity-50">
            <i class="fa fa-folder-open d-block mb-2 fs-2"></i>
            <small>Henüz bir görev bulunmuyor.</small>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --bg-color: #f8f9fa;
      --card-bg: #ffffff;
      --text-main: #212529;
      --text-muted: #6c757d;
      --border-color: #eeeeee;
      --input-bg: #f1f3f5;
      --mustard: #ffb703;
    }
    .dark-theme {
      --bg-color: #121212;
      --card-bg: #1e1e1e;
      --text-main: #e0e0e0;
      --text-muted: #a0a0a0;
      --border-color: #333333;
      --input-bg: #2d2d2d;
    }
    .app-container { background: var(--bg-color); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px; font-family: 'Inter', sans-serif; transition: 0.5s; }
    .glass-card { width: 100%; max-width: 580px; background: var(--card-bg); border-radius: 30px; padding: 35px; border: 1px solid var(--border-color); transition: 0.5s; }
    .btn-theme-toggle { background: var(--input-bg); border: none; color: var(--mustard); width: 40px; height: 40px; border-radius: 12px; cursor: pointer; transition: 0.3s; }
    .stat-box { background: var(--input-bg); border-radius: 15px; padding: 12px; text-align: center; color: var(--text-main); }
    .active-stat { background: #ffb70322; border: 1px solid var(--mustard); color: var(--mustard); }
    .overdue-stat { background: #fff1f022; color: #ff4d4d; border: 1px solid #ff4d4d44; }
    .text-mustard { color: var(--mustard); }
    .theme-text { color: var(--text-main) !important; }
    .btn-mustard { background: var(--mustard); color: #212529; border: none; font-weight: bold; }
    .custom-input { background: transparent !important; border-bottom: 1px solid var(--border-color) !important; border-radius: 0; }
    .tab-btn { border: none; background: var(--input-bg); color: var(--text-muted); padding: 8px 15px; border-radius: 10px; font-size: 0.8rem; font-weight: 600; cursor: pointer; }
    .tab-btn.active { background: var(--mustard); color: #000; }
    .todo-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 20px; padding: 18px; margin-bottom: 12px; transition: 0.3s; }
    .high-priority { border-left: 5px solid var(--mustard); }
    .badge-priority { background: var(--mustard); color: #000; font-size: 0.6rem; padding: 2px 8px; border-radius: 5px; font-weight: 800; text-transform: uppercase; }
    .badge-category-btn { background: var(--input-bg); border: 1px solid transparent; color: var(--text-main); padding: 5px 14px; border-radius: 20px; font-size: 0.75rem; cursor: pointer; transition: 0.3s; display: flex; align-items: center; gap: 8px; }
    .active-cat { border-color: var(--mustard) !important; font-weight: bold; background: #fff; }
    .dot { width: 7px; height: 7px; border-radius: 50%; }
    .btn-add-cat { width: 32px; height: 32px; border-radius: 50%; border: 1px dashed var(--mustard); background: transparent; color: var(--mustard); display: flex; align-items: center; justify-content: center; cursor: pointer; }
    .form-control-color { width: 25px; height: 25px; padding: 0; border-radius: 4px; cursor: pointer; }
    .badge-cat-item { font-size: 0.65rem; padding: 2px 8px; border-radius: 6px; font-weight: 700; text-transform: uppercase; }
    .custom-scroll { max-height: 380px; overflow-y: auto; padding-right: 10px; }
    .custom-scroll::-webkit-scrollbar { width: 4px; }
    .custom-scroll::-webkit-scrollbar-thumb { background: var(--mustard); border-radius: 10px; }
    .animate-in { animation: slideUp 0.4s ease-out; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class AppComponent implements OnInit {
  todoItems: any[] = []; 
  categories: any[] = []; // Artık dinamik gelecek
  
  selectedCategoryId: string | null = null;
  filter: 'all' | 'completed' | 'overdue' = 'all';
  searchText = '';
  isDarkMode = false;
  
  // Yeni Kategori Değişkenleri
  showCategoryInput = false;
  newCategoryName = '';
  newCategoryColor = '#ffb703';

  newTodoText = '';
  newTodoDescription = '';
  newTodoDeadline = '';
  newPriority = 1;

  constructor(private todoService: TodoService) {}

  ngOnInit() { 
    this.getList();
    this.loadCategories();
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
  }

  loadCategories() {
    this.todoService.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  addCategory() {
    if (!this.newCategoryName.trim()) return;
    this.todoService.createCategory(this.newCategoryName, this.newCategoryColor).subscribe((newCat) => {
      this.categories.push(newCat);
      this.newCategoryName = '';
      this.showCategoryInput = false;
    });
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  getList() {
    this.todoService.getList().subscribe(res => {
      this.todoItems = res;
    });
  }

  get filteredItems() {
    let items = [...this.todoItems];
    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();
      items = items.filter(i => 
        i.text.toLowerCase().includes(search) || 
        (i.description && i.description.toLowerCase().includes(search))
      );
    }
    if (this.filter === 'completed') items = items.filter(i => i.isCompleted);
    if (this.filter === 'overdue') items = items.filter(i => this.isOverdue(i));
    return items.sort((a, b) => b.priority - a.priority);
  }

  getPendingCount() { return this.todoItems ? this.todoItems.filter(i => !i.isCompleted).length : 0; }
  getCompletedCount() { return this.todoItems ? this.todoItems.filter(i => i.isCompleted).length : 0; }
  getOverdueCount() { return this.todoItems ? this.todoItems.filter(i => this.isOverdue(i)).length : 0; }

  isOverdue(item: any) {
    if (!item.deadline || item.isCompleted) return false;
    return new Date(item.deadline) < new Date();
  }

  create() {
    if (!this.newTodoText.trim()) return;
    this.todoService.create({
      text: this.newTodoText,
      description: this.newTodoDescription,
      deadline: this.newTodoDeadline,
      priority: Number(this.newPriority),
      categoryId: this.selectedCategoryId
    }).subscribe(() => {
      this.resetForm();
      this.getList();
    });
  }

  toggleComplete(item: any) {
    item.isCompleted = !item.isCompleted;
    this.todoService.update(item.id, {
      text: item.text, 
      description: item.description,
      deadline: item.deadline, 
      isCompleted: item.isCompleted,
      priority: item.priority,
      categoryId: item.categoryId
    }).subscribe();
  }

  delete(id: string) {
    if (confirm('Bu görevi silmek istediğine emin misin?')) {
      this.todoService.delete(id).subscribe(() => this.getList());
    }
  }

  resetForm() { 
    this.newTodoText = ''; 
    this.newTodoDescription = ''; 
    this.newTodoDeadline = ''; 
    this.newPriority = 1; 
    this.selectedCategoryId = null; 
  }
}