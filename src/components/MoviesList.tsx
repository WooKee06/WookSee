import { FC, useCallback } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi"; // Изменил импорт
import { setSelectedMovie } from "../store/features/movies/moviesSlice";
import { AppDispatch } from "../store/store";

interface MoviesListProps {
  MovieGenre: string;
  Popular: boolean;
  title: string;
}

const MoviesList: FC<MoviesListProps> = ({ MovieGenre, Popular, title }) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: movies, isLoading } = useGetAllMoviesQuery(); // Используем новый хук

  const openMovie = useCallback(
    (id: string) => {
      const selectedMovie = movies?.find((movie) => movie.imdbID === id);
      navigate(`/movies/${id}`);
      dispatch(setSelectedMovie(selectedMovie));
    },
    [navigate, dispatch, movies]
  );

  if (isLoading) {
    return (
      <div className="weekly wrapper">
        <div className="weekly-title">
          <Skeleton height={40} width="200px" />
        </div>
        <div className="weekly-list">
          <Swiper spaceBetween={30} slidesPerView={7} grabCursor={true}>
            {Array.from({ length: 7 }).map((_, index) => (
              <SwiperSlide key={index} className="movie">
                <Skeleton height={200} width="100%" />
                <Skeleton
                  height={20}
                  width="60%"
                  style={{ marginTop: "10px" }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    );
  }

  // Фильтрация фильмов
  const filteredMovies = movies?.filter((movie) => {
    if (!movie.Genre) return false;

    // Если нужны популярные фильмы
    if (Popular) {
      return movie.Genre.toLowerCase().includes("popular");
    }

    // Если нужны фильмы определенного жанра
    if (MovieGenre && MovieGenre !== "All") {
      return movie.Genre.toLowerCase().includes(MovieGenre.toLowerCase());
    }

    return true;
  });

  // Если нет фильмов после фильтрации
  if (!filteredMovies || filteredMovies.length === 0) {
    return (
      <div className="weekly wrapper">
        <div className="weekly-title">
          <h2>{title}</h2>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            color: "#666",
          }}
        >
          Фильмы не найдены
        </div>
      </div>
    );
  }

  return (
    <div className="weekly wrapper">
      <div className="weekly-title">
        <h2>{title}</h2>

        <div className="btn-slider">
          <div className={`${MovieGenre}-prev`}>
            <svg
              width="32"
              height="33"
              viewBox="0 0 32 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="-0.5"
                y="0.5"
                width="31"
                height="31"
                rx="7.5"
                transform="matrix(-1 0 0 1 31 0.5)"
                stroke="white"
              />
              <path
                d="M22 16.4H10M10 16.4L15.4 11M10 16.4L15.4 21.8"
                stroke="white"
              />
            </svg>
          </div>

          <div className={`${MovieGenre}-next`}>
            <svg
              width="32"
              height="33"
              viewBox="0 0 32 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.5"
                y="1"
                width="31"
                height="31"
                rx="7.5"
                stroke="white"
              />
              <path
                d="M10 16.4H22M22 16.4L16.6 11M22 16.4L16.6 21.8"
                stroke="white"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="weekly-list">
        <Swiper
          spaceBetween={30}
          slidesPerView={"auto"}
          grabCursor={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: `.${MovieGenre}-next`,
            prevEl: `.${MovieGenre}-prev`,
          }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
        >
          {filteredMovies.map((movie, index) => (
            <SwiperSlide
              key={movie.imdbID} // Используем imdbID как ключ
              className="movie"
              onClick={() => openMovie(movie.imdbID)}
            >
              <img src={movie.Poster} alt={movie.Title} />
              {Popular && <span>{index + 1}</span>}
              <div className="movie-info">
                <div>
                  <span>{movie.Year}</span>
                  <h2>{movie.Title}</h2>
                  <p>
                    {movie.description
                      ? `${movie.description.slice(0, 150)}...`
                      : "Описание отсутствует"}
                  </p>
                </div>
                <button>Смотреть</button>

                {/* Показываем прогресс просмотра если есть */}
                {movie.watchedPercentage && movie.watchedPercentage > 0 && (
                  <div
                    style={{
                      marginTop: "10px",
                      width: "100%",
                      height: "4px",
                      backgroundColor: "#e0e0e0",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${movie.watchedPercentage}%`,
                        height: "100%",
                        backgroundColor: "#ff6b6b",
                        transition: "width 0.3s ease",
                      }}
                    ></div>
                    <small
                      style={{
                        display: "block",
                        marginTop: "5px",
                        color: "#666",
                        fontSize: "12px",
                      }}
                    >
                      Просмотрено: {movie.watchedPercentage}%
                    </small>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MoviesList;
