import { useState } from 'react';

const PRIORITIES = [
  { key: 'normal', label: 'Normal' },
  { key: 'medium', label: 'Sedang' },
  { key: 'high', label: 'Tinggi' },
];

const PRIORITY_LABELS = {
  high: 'Tinggi',
  medium: 'Sedang',
  normal: 'Normal',
};

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority || 'normal');
  const [editError, setEditError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const checkboxId = `todo-${todo.id}`;
  const priority = todo.priority || 'normal';

  const triggerShake = () => {
    setIsShaking(false);
    requestAnimationFrame(() => setIsShaking(true));
  };

  const handleStartEdit = () => {
    setEditText(todo.text);
    setEditPriority(priority);
    setEditError('');
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditError('');
    setIsShaking(false);
  };

  const handleSaveEdit = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditError('Teks tugas tidak boleh kosong.');
      triggerShake();
      return;
    }

    onEdit(todo.id, trimmed, editPriority);
    setIsEditing(false);
    setEditError('');
    setJustSaved(true);
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const handleDeleteClick = () => {
    if (isRemoving) return;
    setIsRemoving(true);
    setTimeout(() => {
      onDelete(todo.id);
    }, 140);
  };

  if (isEditing) {
    return (
      <li className="todo-item todo-item-editing">
        <div
          className={`todo-edit-row ${isShaking ? 'is-shaking' : ''}`}
          onAnimationEnd={() => setIsShaking(false)}
        >
          <input
            type="text"
            className={`todo-input todo-edit-input ${
              editError ? 'input-error' : ''
            }`}
            value={editText}
            onChange={(e) => {
              setEditText(e.target.value);
              if (editError) setEditError('');
            }}
            onKeyDown={handleEditKeyDown}
            aria-label="Edit teks tugas"
            autoFocus
          />
        </div>

        {editError && (
          <p className="error-message" role="alert">
            {editError}
          </p>
        )}

        <div className="todo-edit-footer">
          <div className="priority-picker" role="group" aria-label="Edit prioritas">
            {PRIORITIES.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`btn-priority priority-${item.key} ${
                  editPriority === item.key ? 'selected' : ''
                }`}
                onClick={() => setEditPriority(item.key)}
                aria-pressed={editPriority === item.key}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="todo-item-actions">
            <button
              type="button"
              className="btn-small btn-primary-sm"
              onClick={handleSaveEdit}
            >
              Simpan
            </button>
            <button
              type="button"
              className="btn-small btn-secondary"
              onClick={handleCancelEdit}
            >
              Batal
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''} ${
        isRemoving ? 'is-removing' : ''
      } ${justSaved ? 'is-just-saved' : ''}`}
      onAnimationEnd={() => setJustSaved(false)}
    >
      <div className="todo-item-content">
        <input
          id={checkboxId}
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          disabled={isRemoving}
        />
        <div className="todo-text-wrapper">
          <label
            htmlFor={checkboxId}
            className="todo-text"
            onDoubleClick={handleStartEdit}
            title="Double-click untuk edit"
          >
            <span className="todo-text-strike">{todo.text}</span>
          </label>
          <span className={`status-chip status-${priority}`}>
            {PRIORITY_LABELS[priority]}
          </span>
        </div>
      </div>

      <div className="todo-item-actions">
        <button
          type="button"
          className="btn-small btn-secondary"
          onClick={handleStartEdit}
          disabled={isRemoving}
          aria-label={`Edit tugas ${todo.text}`}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-small btn-destructive"
          onClick={handleDeleteClick}
          disabled={isRemoving}
          aria-label={`Hapus tugas ${todo.text}`}
        >
          Hapus
        </button>
      </div>
    </li>
  );
}

export default TodoItem;