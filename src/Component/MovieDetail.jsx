import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      // ✅ instant load from cache if available
      const cached = sessionStorage.getItem(`movie-${id}`);
      if (cached) {
        setMovie(JSON.parse(cached));
        return;
      }

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=29c90371&i=${id}`
      );
      const data = await res.json();

      sessionStorage.setItem(`movie-${id}`, JSON.stringify(data));
      setMovie(data);

      // ✅ preload image (no size change)
      if (data?.Poster && data.Poster !== "N/A") {
        const img = new Image();
        img.src = data.Poster;
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (!movie) return null;

  return (
    <div className="grid p-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://avatars.dicebear.com/api/adventurer-neutral/mail%40ashallendesign.co.uk.svg"
          }
          alt={movie.Title}
          className="w-full h-72 object-cover"
        />

        <div className="p-4">
          <h2 className="text-lg font-semibold break-words min-h-[3rem] text-white">
            {movie.Title}
          </h2>
          <p className="text-gray-400 text-sm">
            {movie.Year} • {movie.Type}
          </p>
          <p className="text-gray-400 text-sm">🎬 {movie.Director}</p>
          <p className="text-gray-400 text-sm">⭐ IMDb: {movie.imdbRating}</p>
          <p className="text-gray-300 text-sm mt-3">{movie.Plot}</p>
        </div>

        <div className="pl-4 pb-4">
          <Link
            to="/home"
            className="inline-block bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
