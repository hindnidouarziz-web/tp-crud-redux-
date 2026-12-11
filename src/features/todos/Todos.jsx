import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, updateTodo, toggleTodo, deleteTodo, setFilter } from './todosSlice';

const FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'completed', label: 'Complétées' },
  { id: 'active', label: 'En cours' },
];

export default function Todos() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.todos.items);
  const filter = useSelector((s) => s.todos.filter);

  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const visible = items.filter((t) =>
    filter === 'all' ? true : filter === 'completed' ? t.completed : !t.completed
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text.trim()));
    setText('');
  };

  const startEdit = (t) => {
    setEditId(t.id);
    setEditText(t.text);
  };

  const saveEdit = () => {
    if (editText.trim()) dispatch(updateTodo({ id: editId, text: editText.trim() }));
    setEditId(null);
  };

  return (
    <section>
      <h2>Exercice 1  Todo</h2>

      <form className="row" onSubmit={handleAdd} style={{ marginBottom: 12 }}>
        <input
          style={{ flex: 1 }}
          placeholder="Nouvelle tâche…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn primary">Ajouter</button>
      </form>

      <div className="row" style={{ marginBottom: 12 }}>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={filter === f.id ? 'btn on' : 'btn'}
            onClick={() => dispatch(setFilter(f.id))}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="list">
        {visible.map((t) => (
          <li key={t.id}>
            {editId === t.id ? (
              <>
                <input
                  style={{ flex: 1 }}
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                />
                <div className="row">
                  <button className="btn primary" onClick={saveEdit}>OK</button>
                  <button className="btn" onClick={() => setEditId(null)}>Annuler</button>
                </div>
              </>
            ) : (
              <>
                <label className="row">
                  <input type="checkbox" checked={t.completed} onChange={() => dispatch(toggleTodo(t.id))} />
                  <span className={t.completed ? 'done' : ''}>{t.text}</span>
                </label>
                <div className="row">
                  <button className="btn" onClick={() => startEdit(t)}>Modifier</button>
                  <button className="btn danger" onClick={() => dispatch(deleteTodo(t.id))}>Supprimer</button>
                </div>
              </>
            )}
          </li>
        ))}
        {visible.length === 0 && <li className="muted">Aucune tâche.</li>}
      </ul>
    </section>
  );
}
