// src/store/useLoginPopupStore.ts
// import { create } from "zustand";

// interface LoginPopupState {
//     open: boolean;
//     toggle: () => void;
//     close: () => void;
//     openPopup: () => void;
// }

// export const useLoginPopupStore = create<LoginPopupState>((set) => ({
//     open: false,

//     toggle: () => set((state) => ({ open: !state.open })),
//     close: () => set({ open: false }),
//     openPopup: () => set({ open: true }),
// }));


import { create } from "zustand";

interface LoginPopupState {
    open: boolean;
    mode: "login" | "register";
    openLogin: () => void;
    openRegister: () => void;
    close: () => void;
    setMode: (m: "login" | "register") => void;
}

export const useLoginPopupStore = create<LoginPopupState>((set) => ({
    open: false,
    mode: "login",

    openLogin: () => set({ open: true, mode: "login" }),
    openRegister: () => set({ open: true, mode: "register" }),

    close: () => set({ open: false }),
    setMode: (m) => set({ mode: m }),
}));
