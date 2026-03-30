using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Volo.Abp.Application.Services;
namespace ToDoApp;

public interface ITodoAppService : IApplicationService
{
    Task<List<TodoItemDto>> GetListAsync();
    Task<TodoItemDto> CreateAsync(CreateTodoDto input);
    Task UpdateAsync(Guid id, UpdateTodoDto input);       
    Task DeleteAsync(Guid id);
}