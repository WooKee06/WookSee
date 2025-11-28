import { FC } from "react";
import ContinueViewing from "../components/ContinueViewing";
import Header from "../components/Header";
import MoviesList from "../components/MoviesList";
import RecomMovie from "../components/RecomMovie";
import "../styles/pages/Home.scss";

const Home: FC = () => {
  return (
    <>
      <Header />

      <RecomMovie />
      <ContinueViewing />
      <MoviesList MovieGenre={"Popular"} Popular={true} title="Weekly Top" />

      <MoviesList MovieGenre={"Fantasy"} Popular={false} title="Fantasy" />

      <MoviesList MovieGenre={"Drama"} Popular={false} title="Drama" />
    </>
  );
};

export default Home;
