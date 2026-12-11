import { useState } from 'react';
import Todos from './features/todos/Todos';
import Contacts from './features/contacts/Contacts';
import Products from './features/products/Products';
import Notes from './features/notes/Notes';
import Users from './features/users/Users';
import Cart from './features/cart/Cart';

const TABS = [
  { id: 1, label: '1. Todo', Component: Todos },
  { id: 2, label: '2. Contacts', Component: Contacts },
  { id: 3, label: '3. Inventaire', Component: Products },
  { id: 4, label: '4. Notes', Component: Notes },
  { id: 5, label: '5. Utilisateurs', Component: Users },
  { id: 6, label: '6. Panier', Component: Cart },
];

export default function App() {
  const [active, setActive] = useState(1);
  const { Component } = TABS.find((t) => t.id === active);

  return (
    <div className="container">
      <h1>TP CRUD – Redux</h1>
      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={t.id === active ? 'tab active' : 'tab'}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      <main className="card">
        <Component />
      </main>
    </div>
  );
}
