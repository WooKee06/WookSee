import { FC, useCallback } from "react";
import Skeleton from "react-loading-skeleton";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi"; // Изменил импорт
import { setSelectedMovie } from "../store/features/movies/moviesSlice";
import { AppDispatch } from "../store/store";

const ContinueWatching: FC = () => {
  // Переименовал компонент для ясности
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: allMovies, isLoading } = useGetAllMoviesQuery(); // Используем общий хук

  // Фильтруем фильмы для продолжения просмотра (те что имеют watchedPercentage)
  const continueMovies =
    allMovies?.filter(
      (movie) =>
        movie.watchedPercentage &&
        movie.watchedPercentage > 0 &&
        movie.watchedPercentage < 100
    ) || [];

  const openMovie = useCallback(
    (id: string) => {
      const selectedMovie = allMovies?.find((movie) => movie.imdbID === id);
      navigate(`/movies/${id}`);
      dispatch(setSelectedMovie(selectedMovie));
    },
    [navigate, dispatch, allMovies]
  );

  if (isLoading) {
    return (
      <div className="continue-viewing wrapper">
        <div className="continue-viewing-title">
          <Skeleton height={40} width="200px" />
        </div>
        <div className="continue-viewing-list">
          <Swiper spaceBetween={30} slidesPerView={"auto"} grabCursor={true}>
            {Array.from({ length: 7 }).map((_, index) => (
              <SwiperSlide key={index} className="continue-movie">
                <Skeleton height={130} width="100%" />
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

  // Если нет фильмов для продолжения просмотра
  if (!continueMovies || continueMovies.length === 0) {
    return (
      <div className="continue-viewing wrapper">
        <div className="continue-viewing-title">
          <h2>Продолжить просмотр</h2>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "40px",
            color: "#666",
          }}
        >
          <p>Начните смотреть фильмы, чтобы они появились здесь</p>
          <small>Прогресс просмотра будет отображаться в этом разделе</small>
        </div>
      </div>
    );
  }

  return (
    <div className="continue-viewing wrapper">
      <div className="continue-viewing-title">
        <h2>Продолжить просмотр</h2>
        <div className="btn-slider">
          <div className="slide-prev">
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

          <div className="slide-next">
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
      <div className="continue-viewing-list">
        <Swiper
          spaceBetween={30}
          slidesPerView={"auto"}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".slide-next",
            prevEl: ".slide-prev",
          }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
        >
          {continueMovies.map((movie) => (
            <SwiperSlide
              key={movie.imdbID}
              onClick={() => openMovie(movie.imdbID)}
              className="continue-movie"
            >
              <div
                className="img"
                style={{
                  backgroundImage: `url(${movie.bgPoster || movie.Poster})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="play-layout">
                  <svg
                    width="35"
                    height="35"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 18C12.1217 18 14.1566 17.1571 15.6569 15.6569C17.1571 14.1566 18 12.1217 18 10C18 7.87827 17.1571 5.84344 15.6569 4.34315C14.1566 2.84285 12.1217 2 10 2C7.87827 2 5.84344 2.84285 4.34315 4.34315C2.84285 5.84344 2 7.87827 2 10C2 12.1217 2.84285 14.1566 4.34315 15.6569C5.84344 17.1571 7.87827 18 10 18ZM9.555 7.168C9.4044 7.06752 9.22935 7.00981 9.04852 7.00103C8.86769 6.99224 8.68786 7.03272 8.52823 7.11813C8.3686 7.20354 8.23516 7.33068 8.14213 7.48599C8.04909 7.6413 7.99997 7.81896 8 8V12C7.99997 12.181 8.04909 12.3587 8.14213 12.514C8.23516 12.6693 8.3686 12.7965 8.52823 12.8819C8.68786 12.9673 8.86769 13.0078 9.04852 12.999C9.22935 12.9902 9.4044 12.9325 9.555 12.832L12.555 10.832C12.692 10.7407 12.8043 10.617 12.8819 10.4718C12.9596 10.3267 13.0002 10.1646 13.0002 10C13.0002 9.83539 12.9596 9.67332 12.8819 9.52818C12.8043 9.38304 12.692 9.25932 12.555 9.168L9.555 7.168Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <div className="film-progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${movie.watchedPercentage}%` }}
                  ></div>
                  <div className="progress-text">
                    {movie.watchedPercentage}% просмотрено
                  </div>
                </div>

                {/* Бейдж времени если нужно */}
                <div className="time-badge">
                  Осталось: {100 - (movie.watchedPercentage || 0)}%
                </div>
              </div>
              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <span>{movie.Year}</span>

                {/* Дополнительная информация */}
                {movie.Genre && (
                  <div className="genre-info">
                    <small>{movie.Genre.split(",")[0]}</small>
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

export default ContinueWatching;
