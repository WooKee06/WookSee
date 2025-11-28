import { configureStore } from '@reduxjs/toolkit'
import { movieApi } from './features/movies/moviesApi.ts'
import moviesReducer from './features/movies/moviesSlice'

export const store = configureStore({
	reducer: {
		movies: moviesReducer,
		[movieApi.reducerPath]: movieApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(movieApi.middleware),
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
