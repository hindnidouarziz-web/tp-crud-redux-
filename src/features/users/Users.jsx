import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EntityForm from '../../components/EntityForm';
import { addUser, updateUser, deleteUser, setPage } from './usersSlice';

const FIELDS = [
  { name: 'nom', label: 'Nom' },
  { name: 'username', label: "Nom d'utilisateur" },
  { name: 'email', label: 'Email', type: 'email' },
];

export default function Users() {
  const dispatch = useDispatch();
  const { items, page, pageSize } = useSelector((s) => s.users);
  const [editing, setEditing] = useState(null);

  
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, totalPages); 
  const start = (current - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  const handleSubmit = (values) => {
    if (editing) {
      dispatch(updateUser({ id: editing.id, ...values }));
      setEditing(null);
    } else {
      dispatch(addUser(values));
    }
  };

  return (
    <section>
      <h2>Exercice 5  Gestion des utilisateurs</h2>

      <h3>{editing ? "Modifier l'utilisateur" : 'Ajouter un utilisateur'}</h3>
      <EntityForm
        key={editing ? editing.id : 'new'}
        fields={FIELDS}
        initial={editing || undefined}
        submitLabel={editing ? 'Mettre à jour' : 'Ajouter'}
        onCancel={editing ? () => setEditing(null) : undefined}
        onSubmit={handleSubmit}
      />

      <table>
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Username</th><th>Email</th><th></th></tr>
        </thead>
        <tbody>
          {pageItems.map((u) => (
            <tr key={u.id}>
              <td>{u.id.length > 4 ? '—' : u.id}</td>
              <td>{u.nom}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>
                <div className="row">
                  <button className="btn" onClick={() => setEditing(u)}>Modifier</button>
                  <button
                    className="btn danger"
                    onClick={() => {
                      dispatch(deleteUser(u.id));
                      if (editing?.id === u.id) setEditing(null);
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="row spread">
        <span className="muted">{items.length} utilisateurs</span>
        <div className="row">
          <button className="btn" disabled={current === 1} onClick={() => dispatch(setPage(current - 1))}>
            ← Précédent
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={n === current ? 'btn on' : 'btn'} onClick={() => dispatch(setPage(n))}>
              {n}
            </button>
          ))}
          <button
            className="btn"
            disabled={current === totalPages}
            onClick={() => dispatch(setPage(current + 1))}
          >
            Suivant →
          </button>
        </div>
      </div>
    </section>
  );
}
