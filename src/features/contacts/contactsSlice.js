import { createSlice, nanoid } from '@reduxjs/toolkit';

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    items: [
      { id: '1', nom: 'Amine Benali', telephone: '0612345678', email: 'amine@mail.com' },
      { id: '2', nom: 'Sara Alaoui', telephone: '0698765432', email: 'sara@mail.com' },
      { id: '3', nom: 'Youssef Idrissi', telephone: '0655443322', email: 'youssef@mail.com' },
    ],
    search: '',
  },
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(contact) {
        return { payload: { id: nanoid(), ...contact } };
      },
    },
    updateContact(state, { payload }) {
      const i = state.items.findIndex((c) => c.id === payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...payload };
    },
    deleteContact(state, { payload: id }) {
      state.items = state.items.filter((c) => c.id !== id);
    },
    setSearch(state, { payload }) {
      state.search = payload;
    },
  },
});

export const { addContact, updateContact, deleteContact, setSearch } = contactsSlice.actions;
export default contactsSlice.reducer;
