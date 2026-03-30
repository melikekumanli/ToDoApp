using System;

namespace ToDoApp;

public class CreateTodoDto
{
    public string Text { get; set; }
    public string Description { get; set; }
    public DateTime? Deadline { get; set; }
    public int Priority { get; set; } // 1: Düşük, 2: Orta, 3: Yüksek
    public Guid? CategoryId { get; set;}
}
