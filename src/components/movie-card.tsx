import type { Movie } from "@models";
import { no_poster, star } from "@assets";

const MovieCard = ({
  movie: { title, poster_path, vote_average, original_language, release_date },
}: {
  movie: Movie;
}) => {
  return (
    <div className="movie-card">
      <img
        alt={title}
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : `${no_poster}`
        }
      />
      <div className="mt-4">
        <h3> {title} </h3>
        <div className="content">
          <div className="rating">
            <img src={star} alt="star_logo" />
            <p className="">{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>

          <span>•</span>
          <p className="lang">{original_language}</p>
          <span>•</span>

          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
