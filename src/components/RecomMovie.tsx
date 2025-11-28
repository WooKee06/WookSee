import { FC, useCallback } from "react";
import Skeleton from "react-loading-skeleton";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Autoplay, Navigation, EffectCoverflow } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi"; // Изменил импорт
import { setSelectedMovie } from "../store/features/movies/moviesSlice";
import { AppDispatch } from "../store/store";

const RecomMovie: FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: allMovies, isLoading } = useGetAllMoviesQuery(); // Используем общий хук

  // Фильтруем популярные фильмы (те что имеют premierPoster или в жанре Popular)
  const popularMovies =
    allMovies?.filter(
      (movie) => movie.premierPoster || movie.Genre?.includes("Popular")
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
      <div className="popular-movie">
        <div className="popular-movie-wrapper">
          <Swiper
            spaceBetween={20}
            slidesPerView={1}
            centeredSlides={true}
            className="popularSwiper"
          >
            <SwiperSlide className="movie">
              <Skeleton height={650} width="100%" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    );
  }

  // Если нет популярных фильмов
  if (!popularMovies || popularMovies.length === 0) {
    return (
      <div className="popular-movie">
        <div className="popular-movie-wrapper">
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#666",
            }}
          >
            <h3>Популярные фильмы</h3>
            <p>Скоро здесь появятся новые премьеры!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="popular-movie">
      <div className="popular-movie-wrapper">
        <Swiper
          spaceBetween={20}
          breakpoints={{
            768: { spaceBetween: 50 },
          }}
          slidesPerView={1}
          centeredSlides={true}
          grabCursor={true}
          loop={popularMovies.length > 1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation={{
            nextEl: ".next",
            prevEl: ".prev",
          }}
          effect={"coverflow"}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          modules={[Autoplay, Navigation, EffectCoverflow]}
          className="popularSwiper"
        >
          {popularMovies.map((movie) => (
            <SwiperSlide
              key={movie.imdbID}
              onClick={() => openMovie(movie.imdbID)}
            >
              <div
                className="mov"
                style={{
                  backgroundImage: `url(${
                    movie.premierPoster || movie.bgPoster || movie.Poster
                  })`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div className="movie-content">
                  <span>{movie.Year}</span>
                  <h3>{movie.Title}</h3>
                  <p>
                    {movie.description
                      ? `${movie.description.slice(0, 100)}...`
                      : "Увлекательный фильм, который стоит посмотреть"}
                  </p>
                  <button>Смотреть</button>

                  {/* Дополнительная информация о фильме */}
                  <div className="movie-meta">
                    {movie.Genre && (
                      <div className="genre-tags">
                        {movie.Genre.split(", ").map((genre, index) => (
                          <span key={index} className="genre-tag">
                            {genre.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {popularMovies.length > 1 && (
            <>
              <button className="prev">
                <svg
                  width="14"
                  height="24"
                  viewBox="0 0 14 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.93934 10.9393C0.353553 11.5251 0.353553 12.4749 0.93934 13.0607L10.4853 22.6066C11.0711 23.1924 12.0208 23.1924 12.6066 22.6066C13.1924 22.0208 13.1924 21.0711 12.6066 20.4853L4.12132 12L12.6066 3.51472C13.1924 2.92893 13.1924 1.97918 12.6066 1.3934C12.0208 0.807612 11.0711 0.807612 10.4853 1.3934L0.93934 10.9393ZM2 13.5H4V10.5H2V13.5Z"
                    fill="white"
                  />
                </svg>
              </button>
              <button className="next">
                <svg
                  width="14"
                  height="24"
                  viewBox="0 0 14 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.0607 10.9393C13.6464 11.5251 13.6464 12.4749 13.0607 13.0607L3.51472 22.6066C2.92893 23.1924 1.97918 23.1924 1.3934 22.6066C0.807612 22.0208 0.807612 21.0711 1.3934 20.4853L9.87868 12L1.3934 3.51472C0.807612 2.92893 0.807612 1.97918 1.3934 1.3934C1.97918 0.807612 2.92893 0.807612 3.51472 1.3934L13.0607 10.9393ZM12 13.5H10V10.5H12V13.5Z"
                    fill="white"
                  />
                </svg>
              </button>
            </>
          )}
        </Swiper>
      </div>
    </div>
  );
};

export default RecomMovie;
