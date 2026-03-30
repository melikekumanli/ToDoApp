import type { EntityDto } from '@abp/ng.core';

export interface CategoryDto extends EntityDto<string> {
  name?: string;
  color?: string;
}

export interface CreateTodoDto {
  text?: string;
  description?: string;
  deadline?: string | null;
  priority?: number;
  categoryId?: string | null;
}

export interface TodoItemDto extends EntityDto<string> {
  text?: string;
  description?: string;
  deadline?: string | null;
  isCompleted?: boolean;
  priority?: number;
  categoryId?: string | null;
  categoryName?: string;
  categoryColor?: string;
}

export interface UpdateTodoDto {
  text?: string;
  description?: string;
  deadline?: string | null;
  isCompleted?: boolean;
  priority?: number;
  categoryId?: string | null;
}
