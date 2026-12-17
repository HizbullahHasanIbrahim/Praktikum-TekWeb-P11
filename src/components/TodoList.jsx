import TodoItem from './TodoItem';

function TodoList({
  todos,
  totalTodos,
  onToggle,
  onEdit,
  onDelete,
  filter,
  searchQuery,
}) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-title">
          {totalTodos === 0 ? 'Belum ada tugas' : 'Tidak ada tugas yang cocok'}
        </p>
        {searchQuery ? (
          <p className="empty-subtitle">
            [0 HASIL UNTUK PENCARIAN &quot;{searchQuery.toUpperCase()}&quot;]
          </p>
        ) : (
          filter !== 'all' &&
          totalTodos > 0 && (
            <p className="empty-subtitle">
              [0 ITEM PADA KATEGORI FILTER INI]
            </p>
          )
        )}
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;