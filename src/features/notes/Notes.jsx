import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EntityForm from '../../components/EntityForm';
import { addNote, updateNote, deleteNote, toggleImportant, setFilter } from './notesSlice';

const FIELDS = [
  { name: 'titre', label: 'Titre' },
  { name: 'contenu', label: 'Contenu', type: 'textarea' },
];

export default function Notes() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.notes.items);
  const filter = useSelector((s) => s.notes.filter);
  const [editing, setEditing] = useState(null);

  const visible = items.filter((n) => filter === 'all' || n.important);

  const handleSubmit = (values) => {
    if (editing) {
      dispatch(updateNote({ id: editing.id, ...values }));
      setEditing(null);
    } else {
      dispatch(addNote(values));
    }
  };

  return (
    <section>
      <h2>Exercice 4  Prise de notes</h2>

      <h3>{editing ? 'Modifier la note' : 'Nouvelle note'}</h3>
      <EntityForm
        key={editing ? editing.id : 'new'}
        fields={FIELDS}
        initial={editing || undefined}
        submitLabel={editing ? 'Mettre à jour' : 'Ajouter'}
        onCancel={editing ? () => setEditing(null) : undefined}
        onSubmit={handleSubmit}
      />

      <div className="row" style={{ marginBottom: 12 }}>
        <button className={filter === 'all' ? 'btn on' : 'btn'} onClick={() => dispatch(setFilter('all'))}>
          Toutes
        </button>
        <button
          className={filter === 'important' ? 'btn on' : 'btn'}
          onClick={() => dispatch(setFilter('important'))}
        >
          ⭐ Importantes
        </button>
      </div>

      <div className="notes">
        {visible.map((n) => (
          <article key={n.id} className={n.important ? 'note important' : 'note'}>
            <h4>{n.important && ' '}{n.titre}</h4>
            <p>{n.contenu}</p>
            <div className="row">
              <button className="btn" onClick={() => dispatch(toggleImportant(n.id))}>
                {n.important ? 'Retirer important' : 'Marquer important'}
              </button>
              <button className="btn" onClick={() => setEditing(n)}>Modifier</button>
              <button
                className="btn danger"
                onClick={() => {
                  dispatch(deleteNote(n.id));
                  if (editing?.id === n.id) setEditing(null);
                }}
              >
                Supprimer
              </button>
            </div>
          </article>
        ))}
        {visible.length === 0 && <p className="muted">Aucune note.</p>}
      </div>
    </section>
  );
}
