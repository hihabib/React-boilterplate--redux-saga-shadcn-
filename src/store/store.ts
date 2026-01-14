import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { useSelector, type TypedUseSelectorHook } from 'react-redux';
import { persistReducer, persistStore } from 'redux-persist';
// @ts-expect-error need not check error as it is a valid import
import storage from 'redux-persist-indexeddb-storage';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './rootSaga';
import authReducer from './features/auth/authSlice';

const sagaMiddleware = createSagaMiddleware()
const persistConfig = {
    key: 'persisted',
    storage: storage('app'),
}
const persistedReducer = persistReducer(persistConfig, combineReducers({
    auth: authReducer,
}))


export const store = configureStore({
    reducer: combineReducers({
        persisted: persistedReducer,
    }),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            thunk: false, // disable thunk if you're using saga
            serializableCheck: false,
        }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

export const persistor = persistStore(store)
export const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
