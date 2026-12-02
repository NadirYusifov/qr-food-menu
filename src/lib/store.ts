import { create } from "zustand";
import type { Foods } from "../types";
import { persist, createJSONStorage } from 'zustand/middleware';

interface CartItems extends Foods {
    quantity: number
}

interface CartState {
    count: number
    items: CartItems[]
    addToCart: (food: Foods) => void
    removeCart: () => void
    clearFoods: (food: CartItems) => void
    increaseFood: (food: CartItems) => void
    decreaseFood: (food: CartItems) => void
}

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            count: 0,
            items: [],
            addToCart: (food) => set((state) => {
                const findItems = state.items.find((foodItem) => foodItem.name === food.name)
                if (findItems) {
                    return {
                        count: state.count + 1,
                        items: state.items.map((foodItem) => foodItem.name === food.name ? { ...foodItem, quantity: foodItem.quantity + 1 } : foodItem)
                    }
                }
                return {
                    count: state.count + 1,
                    items: [...state.items, { ...food, quantity: 1 }]
                }
            }),
            removeCart: () => set({
                //    const removeFoodss = state.items.find((foodItem) => foodItem.name === food.name)
                //     if (removeFoodss) {
                //         return {
                //             items: state.items.filter((fi) => fi.name !== food.name)
                //         }
                //     }
                //     console.log(removeFoodss);
                items: []
            }),
            clearFoods: (food) => set((state) => {
                return {
                    items: state.items.filter((fi) => fi.name !== food.name)
                }
            }),
            increaseFood: (food) => set((state) => {
                return {
                    count: state.count + 1,
                    items: state.items.map((fi) => fi.name === food.name ? { ...fi, quantity: food.quantity + 1 } : fi)
                }
            }),
            decreaseFood: (food) => set((state) => {
                let defood = state.count - 1

                // if (defood <= 1) {
                //     return {
                //         items: state.items.filter((fi) => fi.name !== food.name)
                //     }
                // }
                return {
                    count: defood,
                    items: state.items.map((fi) => fi.name === food.name ? { ...fi, quantity: food.quantity - 1 } : fi)
                }
            })
        }),
        {
            name: "food-name",
            storage: createJSONStorage(() => localStorage)
        }
    )
)
