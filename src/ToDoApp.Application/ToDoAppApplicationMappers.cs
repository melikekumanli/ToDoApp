using Riok.Mapperly.Abstractions;

namespace ToDoApp;

// Bu öznitelik (Attribute), Mapperly'e bu sınıfın bir eşleyici olduğunu söyler.
[Mapper]
public partial class ToDoAppApplicationMappers
{
    // TodoItem (Veritabanı Nesnesi) -> TodoItemDto (Paket) çevirisi:
    public partial TodoItemDto MapToDto(TodoItem source);
}