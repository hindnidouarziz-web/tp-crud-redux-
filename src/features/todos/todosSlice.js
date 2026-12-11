import { createSlice, nanoid } from '@reduxjs/toolkit';

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [
      { id: '1', text: 'Apprendre Redux', completed: true },
      { id: '2', text: 'Faire le TP CRUD', completed: false },
    ],
    filter: 'all',
  },
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(text) {
        return { payload: { id: nanoid(), text, completed: false } };
      },
    },
    updateTodo(state, { payload }) {
      const todo = state.items.find((t) => t.id === payload.id);
      if (todo) todo.text = payload.text;
    },
    toggleTodo(state, { payload: id }) {
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo(state, { payload: id }) {
      state.items = state.items.filter((t) => t.id !== id);
    },
    setFilter(state, { payload }) {
      state.filter = payload;
    },
  },
});

export const { addTodo, updateTodo, toggleTodo, deleteTodo, setFilter } = todosSlice.actions;
export default todosSlice.reducer;
