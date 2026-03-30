using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;
using System.Linq;
using ToDoApp.Categories;

namespace ToDoApp;

public class TodoAppService : ApplicationService, ITodoAppService
{
    private readonly IRepository<TodoItem, Guid> _todoItemRepository;
    private readonly IRepository<Category, Guid> _categoryRepository;

    public TodoAppService(
        IRepository<TodoItem, Guid> todoItemRepository, 
        IRepository<Category, Guid> categoryRepository)
    {
        _todoItemRepository = todoItemRepository;
        _categoryRepository = categoryRepository;
    }

    // 📂 1. Kategorileri Getir: Sadece giriş yapan kullanıcınınkiler gelir
    public async Task<List<CategoryDto>> GetCategoriesAsync()
    {
        var categories = await _categoryRepository.GetListAsync(c => c.UserId == CurrentUser.Id);
        
        return categories.Select(c => new CategoryDto { 
            Id = c.Id, 
            Name = c.Name, 
            Color = c.Color 
        }).ToList();
    }

    // ➕ 2. Yeni Kategori Oluştur: Kullanıcı ID'siyle beraber kaydeder
    public async Task<CategoryDto> CreateCategoryAsync(string name, string color)
    {
        var category = await _categoryRepository.InsertAsync(new Category 
        { 
            Name = name, 
            Color = color,
            UserId = CurrentUser.Id // Kullanıcıya bağladık
        }, autoSave: true);

        return new CategoryDto { Id = category.Id, Name = category.Name, Color = category.Color };
    }

    // 📋 3. Görevleri Listele
    public async Task<List<TodoItemDto>> GetListAsync()
    {
        var items = await _todoItemRepository.GetListAsync(includeDetails: true);
        
        return items.Select(item => new TodoItemDto
        {
            Id = item.Id,
            Text = item.Text,
            Description = item.Description,
            Deadline = item.Deadline,
            IsCompleted = item.IsCompleted,
            Priority = item.Priority,
            CategoryId = item.CategoryId,
            CategoryName = item.Category?.Name,
            CategoryColor = item.Category?.Color
        }).ToList();
    }

    // ✨ 4. Yeni Görev Oluştur
    public async Task<TodoItemDto> CreateAsync(CreateTodoDto input)
    {
        var todoItem = await _todoItemRepository.InsertAsync(
            new TodoItem 
            { 
                Text = input.Text,
                Description = input.Description,
                Deadline = input.Deadline,
                IsCompleted = false,
                Priority = input.Priority,
                CategoryId = input.CategoryId
            }
        );

        return new TodoItemDto { Id = todoItem.Id, Text = todoItem.Text };
    }

    // 🔄 5. Güncelleme
    public async Task UpdateAsync(Guid id, UpdateTodoDto input)
    {
        var item = await _todoItemRepository.GetAsync(id);
        
        item.Text = input.Text;
        item.Description = input.Description;
        item.Deadline = input.Deadline;
        item.IsCompleted = input.IsCompleted;
        item.Priority = input.Priority;
        item.CategoryId = input.CategoryId;

        await _todoItemRepository.UpdateAsync(item);
    }

    // 🗑️ 6. Sil
    public async Task DeleteAsync(Guid id)
    {
        await _todoItemRepository.DeleteAsync(id);
    }
}