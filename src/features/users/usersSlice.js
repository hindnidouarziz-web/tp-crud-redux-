import { createSlice, nanoid } from '@reduxjs/toolkit';

const seed = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  nom: `Utilisateur ${i + 1}`,
  username: `user${i + 1}`,
  email: `user${i + 1}@mail.com`,
}));

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: seed, page: 1, pageSize: 5 },
  reducers: {
    addUser: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(user) {
        return { payload: { id: nanoid(), ...user } };
      },
    },
    updateUser(state, { payload }) {
      const i = state.items.findIndex((u) => u.id === payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...payload };
    },
    deleteUser(state, { payload: id }) {
      state.items = state.items.filter((u) => u.id !== id);
    },
    setPage(state, { payload }) {
      state.page = payload;
    },
  },
});

export const { addUser, updateUser, deleteUser, setPage } = usersSlice.actions;
export default usersSlice.reducer;
