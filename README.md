# TP CRUD – Redux (6 exercices)

Une seule application React (Vite) avec **Redux Toolkit + React-Redux**.
Chaque exercice est dans un onglet et possède son propre slice (actions + reducer).

## Lancer le projet

```bash
npm install
npm run dev      # puis ouvrir http://localhost:5173
```

## Structure

```
src/
  store.js                 # configureStore : un reducer par exercice
  App.jsx                  # onglets 1 à 6
  components/
    EntityForm.jsx         # formulaire réutilisable (ajout / modification)
    Modal.jsx              # fenêtre modale (exercice 2)
  features/
    todos/      todosSlice.js + Todos.jsx          # Ex 1
    contacts/   contactsSlice.js + Contacts.jsx    # Ex 2
    products/   productsSlice.js + Products.jsx    # Ex 3
    notes/      notesSlice.js + Notes.jsx          # Ex 4
    users/      usersSlice.js + Users.jsx          # Ex 5
    cart/       cartSlice.js + Cart.jsx            # Ex 6
```

## Exigences couvertes

| Ex | Fonctionnalités |
|----|-----------------|
| 1 Todo | ajouter / modifier / supprimer / cocher, filtre Toutes – Complétées – En cours |
| 2 Contacts | id, nom, téléphone, email ; CRUD ; modal de modification ; recherche par nom |
| 3 Inventaire | id, nom, prix, quantité ; CRUD ; tableau ; valeur totale (sélecteur `selectTotalValue`) |
| 4 Notes | titre + contenu ; CRUD ; marquer important ; filtre « importantes » |
| 5 Utilisateurs | id, nom, username, email ; formulaires ajout / modification ; liste ; pagination (5 par page) |
| 6 Panier | ajouter / modifier la quantité / supprimer ; prix total ; codes `PROMO10`, `PROMO20`, `WELCOME5` |
