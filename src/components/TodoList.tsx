import type { FilterType, Todo } from '@/types';
import TodoItem from '@/components/TodoItem';
import styles from './TodoList.module.css';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  filter: FilterType;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }: TodoListProps) {
  if (todos.length === 0) {
    const emptyMessages: Record<FilterType, string> = {
      all: 'No tasks yet. Add one above!',
      active: 'No active tasks. Great job!',
      completed: 'No completed tasks yet.',
    };
    return (
      <div className={styles.empty}>
        <span>{emptyMessages[filter]}</span>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
