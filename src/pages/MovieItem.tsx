import { FC } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import MovieComments from "../components/MovieComments";
import MoviePlayer from "../components/MoviePlayer";
import MoviesList from "../components/MoviesList";
import { useGetAllMoviesQuery } from "../store/features/movies/moviesApi";
import "../styles/pages/MovieItem.scss";

const MovieItem: FC = () => {
  const { data: allMovies } = useGetAllMoviesQuery();
  const paramsMovieId = useParams();

  const movieItem = allMovies?.find(
    (movie) => movie.imdbID === paramsMovieId.id
  );

  if (!movieItem) {
    return <div>Фильм не найден</div>;
  }

  return (
    <>
      <div
        className="hero"
        style={{ backgroundImage: `url(${movieItem?.bgPoster})` }}
      >
        <div className="hero-wrapper">
          <Header />
          <section className="movie">
            <div className="movie-title">
              <h1>{movieItem?.Title}</h1>
              <div>
                <strong>8.5</strong>
                <span>{movieItem?.Year}</span>
                <span>Action movie</span>
                <span>Action movie</span>
                <span>16+</span>
              </div>
            </div>
            <p>{movieItem?.description}</p>

            <div className="person">
              <div>
                <span>Director:</span>
                <ul>
                  <li>Tuck Tucker</li>
                </ul>
              </div>
              <div>
                <span>Actors:</span>
                <ul>
                  <li>Toran Caudell,</li>
                  <li>Francesca Smith,</li>
                  <li>Jamil Walker Smith,</li>
                  <li>Dan Castellaneta</li>
                </ul>
              </div>
            </div>

            <div className="btns">
              <button> Watch </button>
            </div>
          </section>
        </div>
      </div>

      <div className="wrapper">
        <MoviePlayer videoUrl={movieItem?.videoUrl} />
      </div>

      <div className="wrapper">
        <MovieComments />
      </div>

      <MoviesList
        MovieGenre={"Drama"}
        Popular={false}
        title={"Watching the movie"}
      />
    </>
  );
};

export default MovieItem;
