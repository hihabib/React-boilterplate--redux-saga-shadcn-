import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type User = {
    id: number,
    username: string,
    email: string,
    createdAt: string,
    updatedAt: string,
}
type InitialState = {
    user: User | null,
    token: string | null,
}
const initialState: InitialState = {
    user: null,
    token: null,
}
export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
        },
        setToken: (state, action: PayloadAction<string>) => {
            state.token = action.payload;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        fetchLogin: (_state, _action: PayloadAction<{ email: string, password: string }>) => {
            // handled from saga
        },
    },
})

// Action creators are generated for each case reducer function
export const { setUser, setToken, fetchLogin } = authSlice.actions

export default authSlice.reducer