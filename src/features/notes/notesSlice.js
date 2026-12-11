import { createSlice, nanoid } from '@reduxjs/toolkit';

const notesSlice = createSlice({
  name: 'notes',
  initialState: {
    items: [
      { id: '1', titre: 'Réunion', contenu: 'Préparer les slides pour lundi.', important: true },
      { id: '2', titre: 'Courses', contenu: 'Pain, lait, œufs.', important: false },
    ],
    filter: 'all', 
  },
  reducers: {
    addNote: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(note) {
        return { payload: { id: nanoid(), important: false, ...note } };
      },
    },
    updateNote(state, { payload }) {
      const i = state.items.findIndex((n) => n.id === payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...payload };
    },
    deleteNote(state, { payload: id }) {
      state.items = state.items.filter((n) => n.id !== id);
    },
    toggleImportant(state, { payload: id }) {
      const note = state.items.find((n) => n.id === id);
      if (note) note.important = !note.important;
    },
    setFilter(state, { payload }) {
      state.filter = payload;
    },
  },
});

export const { addNote, updateNote, deleteNote, toggleImportant, setFilter } = notesSlice.actions;
export default notesSlice.reducer;
