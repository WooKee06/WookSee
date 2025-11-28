import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../../store";

interface Comment {
  id: number;
  text: string;
  date: string;
}

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  bgPoster: string;
  Genre: string;
  description: string;
  watchedPercentage?: number;
  videoUrl?: string;
  premierPoster?: string;
  comments?: Comment[];
  like?: boolean;
  category?: string;
}

interface MoviesState {
  selectedMovie: Movie | null;
  movies: Movie[];
  likedMovies: Movie[];
}

const initialState: MoviesState = {
  selectedMovie: null,
  movies: [],
  likedMovies: [],
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setSelectedMovie: (state, action: PayloadAction<Movie | undefined>) => {
      if (action.payload) {
        state.selectedMovie = {
          ...action.payload,
          comments: action.payload.comments || [],
        };
      } else {
        state.selectedMovie = null;
      }
    },
    addLikeMovie: (state, action: PayloadAction<Movie>) => {
      const existingIndex = state.likedMovies.findIndex(
        (movie) => movie.imdbID === action.payload.imdbID
      );

      if (existingIndex === -1) {
        state.likedMovies.push({
          ...action.payload,
          like: true,
        });
      }
    },
    removeLikeMovie: (state, action: PayloadAction<string>) => {
      state.likedMovies = state.likedMovies.filter(
        (movie) => movie.imdbID !== action.payload
      );
    },
    toggleLikeMovie: (state, action: PayloadAction<Movie>) => {
      const existingIndex = state.likedMovies.findIndex(
        (movie) => movie.imdbID === action.payload.imdbID
      );

      if (existingIndex === -1) {
        state.likedMovies.push({
          ...action.payload,
          like: true,
        });
      } else {
        state.likedMovies.splice(existingIndex, 1);
      }
    },
    addComment: (
      state,
      action: PayloadAction<{ movieId: string; comment: Comment }>
    ) => {
      const { movieId, comment } = action.payload;

      if (state.selectedMovie && state.selectedMovie.imdbID === movieId) {
        state.selectedMovie.comments = state.selectedMovie.comments
          ? [...state.selectedMovie.comments, comment]
          : [comment];
      }
    },
    deleteComment: (
      state,
      action: PayloadAction<{ movieId: string; commentId: number }>
    ) => {
      const { movieId, commentId } = action.payload;

      if (state.selectedMovie && state.selectedMovie.imdbID === movieId) {
        state.selectedMovie.comments = state.selectedMovie.comments
          ? state.selectedMovie.comments.filter(
              (comment) => comment.id !== commentId
            )
          : [];
      }
    },
    clearComments: (state, action: PayloadAction<string>) => {
      const movieId = action.payload;

      // Очищаем комментарии выбранного фильма
      if (state.selectedMovie && state.selectedMovie.imdbID === movieId) {
        state.selectedMovie.comments = [];
      }
    },

    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload;
    },
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
    },
  },
});

export const {
  setSelectedMovie,
  setMovies,
  clearSelectedMovie,
  addComment,
  deleteComment,
  clearComments,
  addLikeMovie,
  removeLikeMovie,
  toggleLikeMovie,
} = moviesSlice.actions;

export const selectSelectedMovie = (state: RootState) =>
  state.movies.selectedMovie;

export const selectMovies = (state: RootState) => state.movies.movies;

export const selectLikedMovies = (state: RootState) => state.movies.likedMovies;

export const selectIsMovieLiked = (imdbID: string) => (state: RootState) =>
  state.movies.likedMovies.some((movie) => movie.imdbID === imdbID);

export const selectMoviesByCategory =
  (category: string) => (state: RootState) => {
    if (category === "All") return state.movies.movies;
    return state.movies.movies.filter(
      (movie) => movie.category === category || movie.Genre?.includes(category)
    );
  };

export const selectContinueWatching = (state: RootState) =>
  state.movies.movies.filter(
    (movie) => movie.watchedPercentage && movie.watchedPercentage > 0
  );

export const selectPopularMovies = (state: RootState) =>
  state.movies.movies.filter((movie) => movie.Genre?.includes("Popular"));

export default moviesSlice.reducer;
