using System;

namespace ToDoApp;

public class UpdateTodoDto
{
    public string Text { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime? Deadline { get; set; }
    public bool IsCompleted { get; set; }
    public int Priority { get; set; } // 1: Düşük, 2: Orta, 3: Yüksek
    public Guid? CategoryId { get; set;}
}