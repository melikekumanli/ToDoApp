using System;
using Volo.Abp.Domain.Entities;
using ToDoApp.Categories; // Kategori sınıfının bulunduğu namespace

namespace ToDoApp;

public class TodoItem : BasicAggregateRoot<Guid>
{
    public string Text { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? Deadline { get; set; }
    public bool IsCompleted { get; set; }
    public int Priority { get; set; } // 1: Düşük, 2: Orta, 3: Yüksek
    
    // Foreign Key: Veritabanında kategorinin ID'sini tutar
    public Guid? CategoryId { get; set; }

    // Navigation Property: Entity Framework'ün kategoriyi otomatik getirmesini sağlar
    public virtual Category Category { get; set; } 
}