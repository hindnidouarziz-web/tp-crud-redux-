import { configureStore } from '@reduxjs/toolkit';
import todos from './features/todos/todosSlice';
import contacts from './features/contacts/contactsSlice';
import products from './features/products/productsSlice';
import notes from './features/notes/notesSlice';
import users from './features/users/usersSlice';
import cart from './features/cart/cartSlice';

export const store = configureStore({
  reducer: { todos, contacts, products, notes, users, cart },
});
