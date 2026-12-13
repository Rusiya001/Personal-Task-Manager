import {create} from "zustand";

interface AuthStore {
    token: string | null;
    login: () => void;
    logout: () => void;
}

export const useAuthStore = create<AuthStore>()(function (set) {
    function login() {
        set({token: "demo session token"});
    }

    function logout() {
        set({token: null});
    }

    return{
        token: null,
        login: login,
        logout: logout,
    };
});