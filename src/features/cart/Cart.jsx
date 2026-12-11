import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addItem, updateQuantity, removeItem, applyDiscount, removeDiscount, selectSubtotal,
} from './cartSlice';

// Catalogue fixe pour pouvoir ajouter des articles au panier
const CATALOGUE = [
  { id: 'p1', nom: 'Clavier', prix: 250 },
  { id: 'p2', nom: 'Souris', prix: 120 },
  { id: 'p3', nom: 'Écran 24"', prix: 1500 },
  { id: 'p4', nom: 'Casque', prix: 400 },
];

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const discount = useSelector((s) => s.cart.discount);
  const message = useSelector((s) => s.cart.message);
  const subtotal = useSelector(selectSubtotal);
  const [code, setCode] = useState('');

  const reduction = (subtotal * discount.percent) / 100;
  const total = subtotal - reduction;

  return (
    <section>
      <h2>Exercice 6 – Panier d'achat</h2>

      <h3>Catalogue</h3>
      <div className="row" style={{ marginBottom: 16 }}>
        {CATALOGUE.map((p) => (
          <button key={p.id} className="btn" onClick={() => dispatch(addItem(p))}>
            + {p.nom} ({p.prix} MAD)
          </button>
        ))}
      </div>

      <h3>Mon panier</h3>
      <table>
        <thead>
          <tr><th>Article</th><th>Prix</th><th>Quantité</th><th>Sous-total</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id}>
              <td>{i.nom}</td>
              <td>{i.prix.toFixed(2)} MAD</td>
              <td>
                <div className="row">
                  <button className="btn" onClick={() => dispatch(updateQuantity({ id: i.id, quantite: i.quantite - 1 }))}>−</button>
                  <input
                    type="number"
                    min="1"
                    style={{ width: 64 }}
                    value={i.quantite}
                    onChange={(e) => dispatch(updateQuantity({ id: i.id, quantite: Number(e.target.value) }))}
                  />
                  <button className="btn" onClick={() => dispatch(updateQuantity({ id: i.id, quantite: i.quantite + 1 }))}>+</button>
                </div>
              </td>
              <td>{(i.prix * i.quantite).toFixed(2)} MAD</td>
              <td>
                <button className="btn danger" onClick={() => dispatch(removeItem(i.id))}>Supprimer</button>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr><td colSpan="5" className="muted">Le panier est vide.</td></tr>
          )}
        </tbody>
      </table>

      <form
        className="row"
        style={{ marginBottom: 8 }}
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(applyDiscount(code));
          setCode('');
        }}
      >
        <input placeholder="Code de réduction (ex: PROMO10)" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn primary">Appliquer</button>
        {discount.code && (
          <button type="button" className="btn" onClick={() => dispatch(removeDiscount())}>
            Retirer {discount.code}
          </button>
        )}
      </form>
      {message && <div className={message.type === 'success' ? 'success' : 'error'}>{message.text}</div>}

      <div style={{ marginTop: 12 }}>
        <div>Sous-total : {subtotal.toFixed(2)} MAD</div>
        {discount.percent > 0 && <div>Réduction ({discount.percent}%) : −{reduction.toFixed(2)} MAD</div>}
        <div className="total" data-testid="cart-total">Total : {total.toFixed(2)} MAD</div>
      </div>
    </section>
  );
}
