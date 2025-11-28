import { motion } from "framer-motion";
import { ChangeEvent, FC, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setSelectedMovie } from "../store/features/movies/moviesSlice";
import { AppDispatch } from "../store/store";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi";

const Search: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState("");
  const { data: movies } = useGetAllMoviesQuery();
  const navigate = useNavigate();

  const filteredMovies = movies?.filter((movie) =>
    movie.Title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isValidSearchTerm = searchTerm.trim() !== "";

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const openMovie = (id: string) => {
    const selectedMovie = movies?.find((movie) => movie.imdbID === id);
    navigate(`/movies/${id}`);
    dispatch(setSelectedMovie(selectedMovie));
  };

  return (
    <div className="movie-search">
      <div className="input-container">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Поиск фильмов..."
        />
      </div>

      <motion.div
        className={`search-results-wrapper ${isValidSearchTerm ? "hide " : ""}`}
        variants={containerVariants}
        initial="hidden"
        animate={searchTerm ? "visible" : "hidden"}
        transition={{ duration: 0.5 }}
      >
        {isValidSearchTerm && (
          <>
            {filteredMovies && filteredMovies.length > 0 ? (
              <ul className="search-results">
                {filteredMovies.slice(0, 5).map((movie) => (
                  <motion.div key={movie.imdbID} variants={itemVariants}>
                    <li
                      onClick={() => openMovie(movie.imdbID)}
                      key={movie.imdbID}
                    >
                      <div
                        className="image-background"
                        style={{
                          backgroundImage: `url(${
                            movie.bgPoster || movie.Poster
                          })`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
                      <div className="movie-info">
                        <span>{movie.Year}</span>
                        <h3>{movie.Title}</h3>
                        <p>
                          {movie.description
                            ? `${movie.description.slice(0, 50)}...`
                            : "Описание отсутствует"}
                        </p>

                        {movie.watchedPercentage &&
                          movie.watchedPercentage > 0 && (
                            <div className="progress-bar">
                              <div
                                className="progress-fill"
                                style={{
                                  width: `${movie.watchedPercentage}%`,
                                }}
                              ></div>
                              <small>
                                Просмотрено: {movie.watchedPercentage}%
                              </small>
                            </div>
                          )}
                      </div>
                    </li>
                  </motion.div>
                ))}
              </ul>
            ) : (
              <motion.div className="no-results" variants={itemVariants}>
                <p>Ничего не найдено</p>
                <small>Попробуйте изменить запрос</small>
              </motion.div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Search;
