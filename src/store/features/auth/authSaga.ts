import { call, put, takeLatest } from "redux-saga/effects"
import { fetchLogin, setToken, setUser, type User } from "./authSlice";
import type { PayloadAction } from "@reduxjs/toolkit";
import { httpClient, safeApiCall } from "@/store/utils/request";


function* fetchLoginSaga(action: PayloadAction<{ email: string, password: string }>) {
    const auth: {user: User, token: string} | null = yield call(
        safeApiCall,
        () => httpClient<{user: User, token: string}>({
            endpoint: "/auth/login",
            method: "POST",
            body: {
                "email": action.payload.email,
                "password": action.payload.password
            },
        }),
        {
            showSuccessToast: true
        }
    )
    if (auth) {
        yield put(setUser(auth.user));
        yield put(setToken(auth.token));
    }
}
export function* authSaga() {
    yield takeLatest(fetchLogin.type, fetchLoginSaga);
}