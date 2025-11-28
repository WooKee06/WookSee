import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  bgPoster: string;
  Genre: string;
  description: string;
  watchedPercentage: number;
  videoUrl: string;
  premierPoster?: string;
}

export const movieApi = createApi({
  reducerPath: "movieApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://69296b439d311cddf349a9c1.mockapi.io/films",
  }),
  endpoints: (build) => ({
    getAllMovies: build.query<Movie[], void>({
      query: () => "",
    }),
  }),
});

export const { useGetAllMoviesQuery } = movieApi;
