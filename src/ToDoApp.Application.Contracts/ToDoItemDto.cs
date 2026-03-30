using System;
using Volo.Abp.Application.Dtos;

namespace ToDoApp;

public class TodoItemDto : EntityDto<Guid>
{
    public string Text { get; set; }
    public string Description { get; set; }
    public DateTime? Deadline { get; set; }
    public bool IsCompleted { get; set; }
    public int Priority { get; set; } // Bunu eklediğinden emin ol

    // 👈 Hataları çözen yeni alanlar:
    public Guid? CategoryId { get; set; }
    public string CategoryName { get; set; }
    public string CategoryColor { get; set; }
}