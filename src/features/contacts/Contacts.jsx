import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EntityForm from '../../components/EntityForm';
import Modal from '../../components/Modal';
import { addContact, updateContact, deleteContact, setSearch } from './contactsSlice';

const FIELDS = [
  { name: 'nom', label: 'Nom' },
  { name: 'telephone', label: 'Téléphone' },
  { name: 'email', label: 'Email', type: 'email' },
];

export default function Contacts() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.contacts.items);
  const search = useSelector((s) => s.contacts.search);
  const [editing, setEditing] = useState(null);

  const visible = items.filter((c) => c.nom.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <h2>Exercice 2  Contacts</h2>

      <h3>Ajouter un contact</h3>
      <EntityForm fields={FIELDS} submitLabel="Ajouter" onSubmit={(c) => dispatch(addContact(c))} />

      <input
        style={{ width: '100%', marginBottom: 12 }}
        placeholder="🔍 Rechercher par nom…"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />

      <table>
        <thead>
          <tr><th>Nom</th><th>Téléphone</th><th>Email</th><th></th></tr>
        </thead>
        <tbody>
          {visible.map((c) => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.telephone}</td>
              <td>{c.email}</td>
              <td>
                <div className="row">
                  <button className="btn" onClick={() => setEditing(c)}>Modifier</button>
                  <button className="btn danger" onClick={() => dispatch(deleteContact(c.id))}>Supprimer</button>
                </div>
              </td>
            </tr>
          ))}
          {visible.length === 0 && (
            <tr><td colSpan="4" className="muted">Aucun contact trouvé.</td></tr>
          )}
        </tbody>
      </table>

      {editing && (
        <Modal title="Modifier le contact" onClose={() => setEditing(null)}>
          <EntityForm
            key={editing.id}
            fields={FIELDS}
            initial={editing}
            onCancel={() => setEditing(null)}
            onSubmit={(values) => {
              dispatch(updateContact({ id: editing.id, ...values }));
              setEditing(null);
            }}
          />
        </Modal>
      )}
    </section>
  );
}
