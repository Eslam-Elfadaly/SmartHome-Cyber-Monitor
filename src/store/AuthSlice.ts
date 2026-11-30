import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type AuthUserType = {
    id: string,
    name: string,
    email: string,
    role: 'it_specialist',
}

type AuthState = {
    token: string | null,
    user: AuthUserType | null,
}

// a session saved by an older version of the app (e.g. the "Home owner" user) is dropped, so you land on /login again
const getSavedSession = (): AuthState => {
    try {
        const user = JSON.parse(localStorage.getItem('user') ?? 'null');
        const token = localStorage.getItem('token');
        if(token && user?.role === 'it_specialist') return { token, user };
    } catch { /* ignore broken saved data */ }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return { token: null, user: null };
}

const initialState: AuthState = getSavedSession();

const AuthSlice = createSlice({

    name:'auth',

    initialState:initialState,

    reducers:{

        setCredentials: (state, action: PayloadAction<{token: string, user: AuthUserType}>)=>{
            state.token = action.payload.token;
            state.user = action.payload.user;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('user', JSON.stringify(action.payload.user));
        },

        logout: (state)=>{
            state.token = null;
            state.user = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    }

})

export const {setCredentials, logout} = AuthSlice.actions;

export default AuthSlice.reducer
