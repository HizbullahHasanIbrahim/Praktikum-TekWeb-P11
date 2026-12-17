import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'active', label: 'Aktif' },
  { key: 'completed', label: 'Selesai' },
];

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isInverted, setIsInverted] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  // Sinkronkan permukaan terbalik sampai ke root & body
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isInverted ? 'inverted' : 'light'
    );
  }, [isInverted]);

  // Auto-reset konfirmasi hapus massal setelah 3 detik
  useEffect(() => {
    if (!confirmClear) return;
    const timer = setTimeout(() => setConfirmClear(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmClear]);

  const handleAddTodo = (text, priority) => {
    const newTodo = {
      id: Date.now(),
      text,
      priority,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleEditTodo = (id, updatedText, updatedPriority) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text: updatedText, priority: updatedPriority }
          : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
    setConfirmClear(false);
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === 'active'
        ? !todo.completed
        : filter === 'completed'
        ? todo.completed
        : true;

    const matchesSearch = normalizedQuery
      ? todo.text.toLowerCase().includes(normalizedQuery)
      : true;

    return matchesFilter && matchesSearch;
  });

  const allDone = totalCount > 0 && completedCount === totalCount;

  return (
    <main className="app-container">
      <section className="todo-card">
        <header className="todo-header">
          <div className="todo-header-top">
            <h1>Daftar Tugas</h1>
            <button
              type="button"
              className="btn-invert"
              onClick={() => setIsInverted((prev) => !prev)}
              aria-pressed={isInverted}
            >
              {isInverted ? 'Mode: Inverted' : 'Mode: Normal'}
            </button>
          </div>

          <div className="todo-stats">
            <span className="stat-block">
              Total:
              <strong key={totalCount} className="stat-value">
                {totalCount}
              </strong>
            </span>
            <span className="stat-block">
              Selesai:
              <strong key={completedCount} className="stat-value">
                {completedCount}
              </strong>
            </span>
          </div>
        </header>

        <TodoForm onAddTodo={handleAddTodo} />

        <div className="toolbar-section">
          <div className="search-row">
            <input
              type="search"
              className="todo-input search-input"
              placeholder="CARI TUGAS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari tugas"
            />
            {searchQuery && (
              <button
                type="button"
                className="btn-small btn-secondary btn-reset-search"
                onClick={() => setSearchQuery('')}
              >
                Reset
              </button>
            )}
          </div>

          <div className="filter-bar">
            <div className="filter-left">
              <div className="filter-group" role="group" aria-label="Filter tugas">
                {FILTERS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`btn-filter ${filter === item.key ? 'active' : ''}`}
                    onClick={() => setFilter(item.key)}
                    aria-pressed={filter === item.key}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {allDone && (
                <span className="status-chip status-success" role="status">
                  Semua Selesai
                </span>
              )}
            </div>

            <button
              type="button"
              className={`btn-small btn-destructive ${
                confirmClear && completedCount > 0 ? 'is-confirming' : ''
              }`}
              onClick={handleClearCompleted}
              disabled={completedCount === 0}
            >
              {confirmClear && completedCount > 0
                ? `Konfirmasi Hapus (${completedCount})`
                : `Bersihkan Selesai (${completedCount})`}
            </button>
          </div>
        </div>

        <TodoList
          todos={filteredTodos}
          totalTodos={totalCount}
          onToggle={handleToggleTodo}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
          filter={filter}
          searchQuery={normalizedQuery}
        />
      </section>
    </main>
  );
}

export default App;