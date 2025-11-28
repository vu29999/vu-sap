

// src/store/usePopupStore.ts
import { create } from "zustand";

interface PopupState {
    calendarOpen: boolean;
    followingOpen: boolean;
    toggleCalendar: () => void;
    toggleFollowing: () => void;
    closeAll: () => void;
}

export const usePopupStore = create<PopupState>((set) => ({
    calendarOpen: false,
    followingOpen: false,

    toggleCalendar: () =>
        set((state) => ({
            calendarOpen: !state.calendarOpen,
            followingOpen: false,
        })),

    toggleFollowing: () =>
        set((state) => ({
            followingOpen: !state.followingOpen,
            calendarOpen: false,
        })),

    closeAll: () => set({ calendarOpen: false, followingOpen: false }),

}));


// src/store/usePopupStore.ts

// import { create } from "zustand";

// interface PopupState {
//     calendarOpen: boolean;
//     toggleCalendar: () => void;
//     closeAll: () => void;
// }

// export const usePopupStore = create<PopupState>((set) => ({
//     calendarOpen: false,

//     toggleCalendar: () =>
//         set((state) => ({
//             calendarOpen: !state.calendarOpen,
//         })),

//     closeAll: () => set({ calendarOpen: false }),
// }));

