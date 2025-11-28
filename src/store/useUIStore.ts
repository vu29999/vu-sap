import { create } from "zustand";

export type UIStatus = "Login" | "NoLogin" | "Board" | "Post_Detail";

interface UIStore {
    status: UIStatus;
    setStatus: (status: UIStatus) => void;
}

export const useUIStore = create<UIStore>((set) => ({
    status: "NoLogin",
    setStatus: (status) => set({ status }),
}));

//   | "NOTICE"
// | "MyPage"