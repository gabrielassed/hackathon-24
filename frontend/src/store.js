import { create } from 'zustand';

export const useStore = create((set) => ({
    isLogged: false,
    token: null,
    authenticateUser: (token) => set({ isLogged: true, token: token }),
}));