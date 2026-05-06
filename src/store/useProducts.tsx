import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type rating = {
  rate: number;
  count: number;
};
type product = {
  id: number;
  category: string;
  image: string;
  description: string;
  price: number;
  title: string;
  rating: rating;
  quantity?: number;
};

type Store = {
  data: product[] | null;
  addItem: (data: product | null) => void;
  removeItem: (id: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
};

export const useProducts = create<Store>()(
  persist(
    (set, get) => ({
      data: [],
      // Actions
      addItem: (product) => {
        const items = get().data;
        const existing = items.find((i) => i.id === product.id);

        const updatedItems = existing
          ? items.map((i) =>
              i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
            )
          : [...items, { ...product, quantity: 1 }];

        set({ data: updatedItems });
      },

      removeItem: (id) => {
        const items = get().data.filter((i) => i.id !== id);
        set({ data: items });
      },
      increaseQty: (id) => {
        const items = get().data;
        const existing = items.find((i) => i.id === id);
        const updatedItems = existing ? items.map((i) => i.id === id ? { ...i, quantity: i.quantity + 1 } : i): items;
        set({ data: updatedItems });
      },
      decreaseQty: (id) => {
        const items = get().data;
         const existing = items.find((i) => i.id === id);
         const updatedItems = existing
           ? items.map((i) =>{
               if (i.id === id && i.quantity > 1) {
                   return{ ...i, quantity: i.quantity - 1 }
               } else {
                   return i
               }
             })
           : items;
        set({ data: updatedItems });
      },
      clearCart: () => set({ data: [] }),
    }),
    {
      name: "cart-storage", 
      storage: createJSONStorage(() => sessionStorage), 
    },
  ),
);