import { useState } from 'react';

const PRIORITIES = [
  { key: 'normal', label: 'Normal' },
  { key: 'medium', label: 'Sedang' },
  { key: 'high', label: 'Tinggi' },
];

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('normal');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(false);
    requestAnimationFrame(() => setIsShaking(true));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) {
      setError('Nama tugas tidak boleh kosong.');
      triggerShake();
      return;
    }

    onAddTodo(trimmedText, priority);
    setText('');
    setPriority('normal');
    setError('');
    setIsShaking(false);
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="todo-input" className="todo-label">
        Tugas Baru
      </label>

      <div
        className={`todo-form-row ${isShaking ? 'is-shaking' : ''}`}
        onAnimationEnd={() => setIsShaking(false)}
      >
        <input
          id="todo-input"
          type="text"
          className={`todo-input ${error ? 'input-error' : ''}`}
          placeholder="KETIK TUGAS..."
          value={text}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby="todo-feedback"
        />
        <button type="submit" className="btn-add">
          Tambah
        </button>
      </div>

      <div className="priority-picker" role="group" aria-label="Pilih prioritas">
        <span className="priority-picker-label">Prioritas:</span>
        {PRIORITIES.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`btn-priority priority-${item.key} ${
              priority === item.key ? 'selected' : ''
            }`}
            onClick={() => setPriority(item.key)}
            aria-pressed={priority === item.key}
          >
            {item.label}
          </button>
        ))}
      </div>

      {error ? (
        <p id="todo-feedback" className="error-message" role="alert">
          {error}
        </p>
      ) : (
        <p id="todo-feedback" className="helper-text">
          Tekan Enter untuk menambah, double-click teks tugas untuk edit cepat.
        </p>
      )}
    </form>
  );
}

export default TodoForm;