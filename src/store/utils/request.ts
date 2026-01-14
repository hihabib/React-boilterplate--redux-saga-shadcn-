import { toast } from "react-toastify";
import { call, select } from "redux-saga/effects";
import type { ApiResponse, HttpClientOptions, HttpError, SafeApiCallOptions } from "../types/request";
import type { RootState } from "../store";
import { API_BASE_URL } from "@/config/config";



// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function httpClient<TResponse, TPayload extends Record<string, unknown> = any>({
    endpoint,
    method = "GET",
     body,
    params,
    auth,
}: HttpClientOptions<TPayload>): Promise<ApiResponse<TResponse>> {
    try {
        // Build URL with query parameters
        let url = `${API_BASE_URL}${endpoint}`;
        if (params && Object.keys(params).length > 0) {
            const searchParams = new URLSearchParams();
            Object.entries(params).forEach(([key, value]) => {
                if (value !== null && value !== undefined) {
                    if (Array.isArray(value)) {
                        value.forEach(item => {
                            searchParams.append(key, String(item));
                        });
                    } else {
                        searchParams.append(key, String(value));
                    }
                }
            });
            url += `?${searchParams.toString()}`;
        }

        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
            },
            body: body ? JSON.stringify(body) : undefined,
        });

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            const error: HttpError = new Error(
                data?.message || `Request failed with status ${response.status}`
            );
            error.status = response.status;
            error.response = data;
            throw error;
        }

        return data as ApiResponse<TResponse>;
    } catch (err) {
        if ((err as HttpError).status) {
            // Already a structured HttpError (backend responded)
            throw err;
        }
        if (err instanceof Error) {
            // Network/other fetch failure
            throw new Error(`Network/Client error: ${err.message}`);
        }
        throw new Error("Unknown HTTP Client error");
    }
}



export function* safeApiCall<T>(
    apiFn: (token: string) => Promise<ApiResponse<T>>,
    { successMessage, errorMessage, showSuccessToast = false, showErrorToast = true, returnFullResponse = false }: SafeApiCallOptions = {}
): Generator<unknown, ApiResponse<T> | T | null, ApiResponse<T>> {
    const token = (yield select((state: RootState) => state.persisted.auth.token)) as unknown as string;

    try {
        const response = (yield call(apiFn, token)) as ApiResponse<T>;

        if (response.statusCode >= 200 && response.statusCode < 300) {
            if (showSuccessToast)
                toast.success(response.message || successMessage || "Success");
            if (returnFullResponse)
                return response
            return response.data;
        } else {
            if (showErrorToast)
                toast.error(response.message || errorMessage || "Something went wrong");
            return null;
        }
    } catch (err) {
        const error = err as HttpError;
        const backendMessage =
            (error.response && typeof error.response === "object" && "message" in error.response
                ? (error.response as { message?: string }).message
                : undefined) ||
            error.message ||
            errorMessage ||
            "Request failed";
        if (showErrorToast)
            toast.error(backendMessage);
        return null;
    }
}