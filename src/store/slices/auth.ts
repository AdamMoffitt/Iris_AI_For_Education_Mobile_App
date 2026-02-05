import type { AuthState } from "@/types/auth";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types/auth";


const initialState: AuthState = {
    access_token: "",
    id_token: "",
    refresh_token: "",
    challenge: null,
    session: null,
    user: {
        user_id: "",
        username: "",
        email: "",
        email_verified: false,
        first_name: "",
        last_name: "",
        role: "STUDENT",
        district_id: "",
        created_at: "",
        updated_at: "",
        is_canvas_authenticated: false,
        is_google_authenticated: false,
        subscription_status: "active",
        phone_number: "",
        job: "",
        about: "",
        tier: "basic",
    }
};


export const authSlice = createSlice({
    name: "auth",
    initialState: initialState,
    reducers: {
        setAuthState: (_state, action: PayloadAction<AuthState>) => {
            return action.payload;
        },
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
        },
        replaceTokens: (state, action: PayloadAction<{ access_token: string, refresh_token: string }>) => {
            state.access_token = action.payload.access_token;
            state.refresh_token = action.payload.refresh_token;
        },
    },
});

export const { setUser, replaceTokens, setAuthState } = authSlice.actions;
export default authSlice.reducer;