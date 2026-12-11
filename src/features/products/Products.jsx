import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EntityForm from '../../components/EntityForm';
import { addProduct, updateProduct, deleteProduct, selectTotalValue } from './productsSlice';

const FIELDS = [
  { name: 'nom', label: 'Nom' },
  { name: 'prix', label: 'Prix (MAD)', type: 'number', min: 0, step: '0.01' },
  { name: 'quantite', label: 'Quantité', type: 'number', min: 0, step: '1' },
];

export default function Products() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.products.items);
  const total = useSelector(selectTotalValue);
  const [editing, setEditing] = useState(null);

  const handleSubmit = (values) => {
    if (editing) {
      dispatch(updateProduct({ id: editing.id, ...values }));
      setEditing(null);
    } else {
      dispatch(addProduct(values));
    }
  };

  return (
    <section>
      <h2>Exercice 3 Inventaire de produits</h2>

      <h3>{editing ? 'Modifier le produit' : 'Ajouter un produit'}</h3>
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
          <tr><th>Nom</th><th>Prix</th><th>Quantité</th><th>Valeur</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.nom}</td>
              <td>{p.prix.toFixed(2)} MAD</td>
              <td>{p.quantite}</td>
              <td>{(p.prix * p.quantite).toFixed(2)} MAD</td>
              <td>
                <div className="row">
                  <button className="btn" onClick={() => setEditing(p)}>Modifier</button>
                  <button
                    className="btn danger"
                    onClick={() => {
                      dispatch(deleteProduct(p.id));
                      if (editing?.id === p.id) setEditing(null);
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr><td colSpan="5" className="muted">Aucun produit.</td></tr>
          )}
        </tbody>
      </table>

      <div className="total" data-testid="inventory-total">
        Valeur totale de l'inventaire : {total.toFixed(2)} MAD
      </div>
    </section>
  );
}
