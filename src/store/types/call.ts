import { call } from "redux-saga/effects";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function typedCall<Fn extends (...args: any[]) => any>(
    fn: Fn,
    ...args: Parameters<Fn>
): ReturnType<Fn> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return call(fn, ...args) as any;
}