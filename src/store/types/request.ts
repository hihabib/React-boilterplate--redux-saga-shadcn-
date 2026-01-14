// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface HttpClientOptions<TPayload extends Record<string, unknown> = any> {
    endpoint: string;
    method?: "GET" | "POST" | "DELETE" | "PUT" | "PATCH" | "HEAD";
    body?: TPayload;
    params?: Record<string, unknown>;
    auth?: string;
    headers?: Record<string, string>;
}

export interface HttpError extends Error {
    status?: number;
    response?: unknown;
}

export type ApiResponse<T> = {
    statusCode: number;
    data: T;
    message?: string;
};

export interface SafeApiCallOptions {
    successMessage?: string;
    errorMessage?: string;
    retries?: number;       // number of retry attempts
    retryDelay?: number;    // initial delay in ms
    backoffFactor?: number; // multiplier for exponential backoff
}

export interface SafeApiCallOptions {
    successMessage?: string;
    errorMessage?: string;
    showSuccessToast?: boolean;
    showErrorToast?: boolean;
    returnFullResponse?: boolean;
}