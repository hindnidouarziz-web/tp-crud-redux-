import { createSlice } from '@reduxjs/toolkit';

// Codes de réduction valides (pourcentage)
export const DISCOUNT_CODES = { PROMO10: 10, PROMO20: 20, WELCOME5: 5 };

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [{ id: 'p1', nom: 'Clavier', prix: 250, quantite: 1 }],
    discount: { code: null, percent: 0 },
    message: null,
  },
  reducers: {
    addItem(state, { payload }) {
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) existing.quantite += 1;
      else state.items.push({ ...payload, quantite: 1 });
    },
    updateQuantity(state, { payload: { id, quantite } }) {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (quantite <= 0) state.items = state.items.filter((i) => i.id !== id);
      else item.quantite = quantite;
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    applyDiscount(state, { payload }) {
      const code = payload.trim().toUpperCase();
      if (DISCOUNT_CODES[code]) {
        state.discount = { code, percent: DISCOUNT_CODES[code] };
        state.message = { type: 'success', text: `Code ${code} appliqué (-${DISCOUNT_CODES[code]}%)` };
      } else {
        state.discount = { code: null, percent: 0 };
        state.message = { type: 'error', text: 'Code de réduction invalide' };
      }
    },
    removeDiscount(state) {
      state.discount = { code: null, percent: 0 };
      state.message = null;
    },
  },
});

export const selectSubtotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.prix * i.quantite, 0);

export const { addItem, updateQuantity, removeItem, applyDiscount, removeDiscount } = cartSlice.actions;
export default cartSlice.reducer;
