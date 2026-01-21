import { createSlice, PayloadAction } from '@reduxjs/toolkit';
export interface User {
    id: string;
    email: string;
    firstname: string;
    lastname: string;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLogout: boolean;
}

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLogout: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // setToken: (state, action: PayloadAction<string | null>) => {
        //     state.token = action.payload;
        //     state.isAuthenticated = Boolean(action.payload);
        // },
        // setUser: (state, action: PayloadAction<User | null>) => {
        //     state.user = action.payload;
        //     state.isAuthenticated = Boolean(action.payload ?? state.token);
        // },

        // logout: (state) => {
        //     state.user = null;
        //     state.token = null;
        //     state.isAuthenticated = false;
        // },

        // Permet d'hydrater au démarrage côté client
        // hydrateFromStorage: (
        //     state,
        //     action: PayloadAction<{ token: string | null; user: User | null }>
        // ) => {
        //     state.token = action.payload.token;
        //     state.user = action.payload.user;
        //     state.isAuthenticated = Boolean(action.payload.user ?? action.payload.token);
        // },
        clearUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isLogout = true;
        },
    },
});

export const { clearUser } = authSlice.actions;
export default authSlice.reducer;
