import { FC, useCallback, useMemo } from "react";
import Skeleton from "react-loading-skeleton";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi";
import { setSelectedMovie } from "../store/features/movies/moviesSlice";
import { AppDispatch } from "../store/store";

interface CatalogItemListProp {
  activeCategory: string;
}

const CatalogItemList: FC<CatalogItemListProp> = ({ activeCategory }) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: movies, isLoading } = useGetAllMoviesQuery();

  const openMovie = useCallback(
    (id: string) => {
      const selectedMovie = movies?.find((movie) => movie.imdbID === id);
      navigate(`/movies/${id}`);
      dispatch(setSelectedMovie(selectedMovie));
    },
    [navigate, dispatch, movies]
  );

  const filteredMovies = useMemo(() => {
    if (!movies) return [];

    if (activeCategory === "All") return movies;

    return movies.filter((movie) => {
      if (!movie.Genre) return false;
      return movie.Genre.includes(activeCategory);
    });
  }, [movies, activeCategory]);

  if (isLoading) {
    return (
      <>
        {Array.from({ length: 34 }).map((_, index) => (
          <div key={index}>
            <Skeleton height={200} width="100%" />
            <Skeleton height={20} width="60%" style={{ marginTop: "10px" }} />
          </div>
        ))}
      </>
    );
  }

  if (!filteredMovies || filteredMovies.length === 0) {
    return (
      <div
        style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          padding: "40px",
          color: "#666",
        }}
      >
        Фильмы не найдены для категории: {activeCategory}
      </div>
    );
  }

  return (
    <>
      {filteredMovies.map((movie) => (
        <div key={movie.imdbID} style={{ position: "relative" }}>
          <div
            onClick={() => openMovie(movie.imdbID)}
            style={{
              backgroundImage: `url(${movie.Poster})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "200px",
              cursor: "pointer",
              borderRadius: "8px",
            }}
          ></div>
          <h2 style={{ margin: "10px 0 5px 0", fontSize: "16px" }}>
            {movie.Title.length > 15
              ? `${movie.Title.slice(0, 15)}...`
              : movie.Title}
          </h2>
          <span style={{ color: "#666", fontSize: "14px" }}>{movie.Year}</span>
        </div>
      ))}
    </>
  );
};

export default CatalogItemList;
