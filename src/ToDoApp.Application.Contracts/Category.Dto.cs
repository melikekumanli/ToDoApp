using System;
using Volo.Abp.Application.Dtos;

namespace ToDoApp;

public class CategoryDto : EntityDto<Guid>
{
    public string Name { get; set; }
    public string Color { get; set; }
}