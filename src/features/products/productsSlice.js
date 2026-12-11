import { createSlice, nanoid } from '@reduxjs/toolkit';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [
      { id: '1', nom: 'Clavier', prix: 250, quantite: 10 },
      { id: '2', nom: 'Souris', prix: 120, quantite: 25 },
      { id: '3', nom: 'Écran 24"', prix: 1500, quantite: 4 },
    ],
  },
  reducers: {
    addProduct: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(product) {
        return { payload: { id: nanoid(), ...product } };
      },
    },
    updateProduct(state, { payload }) {
      const i = state.items.findIndex((p) => p.id === payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...payload };
    },
    deleteProduct(state, { payload: id }) {
      state.items = state.items.filter((p) => p.id !== id);
    },
  },
});


export const selectTotalValue = (state) =>
  state.products.items.reduce((sum, p) => sum + p.prix * p.quantite, 0);

export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
