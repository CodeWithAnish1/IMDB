import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Movie = () => {
  const [currentMovieDetail, setMovie] = useState();
  const { id } = useParams();

  useEffect(() => {
    getData();
    window.scrollTo(0, 0);
  }, []);

  const getData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`
    );
    const data = await res.json();
    setMovie(data);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black text-white px-4 py-6 font-sans">
      {/* Backdrop */}
      <div className="relative w-full h-[45vh] md:h-[60vh] rounded-xl overflow-hidden shadow-lg">
        {currentMovieDetail?.backdrop_path && (
          <img
            src={`https://image.tmdb.org/t/p/original${currentMovieDetail.backdrop_path}`}
            alt={`${currentMovieDetail.original_title} Backdrop`}
            className="w-full h-full object-cover object-top"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      {/* Movie Content */}
      <div className="flex flex-col md:flex-row gap-10 mt-10 max-w-7xl mx-auto">
        {/* Poster */}
        <div className="md:w-1/3 w-full flex justify-center">
          {currentMovieDetail?.poster_path && (
            <img
              className="w-[80%] md:w-full rounded-2xl shadow-2xl border-2 border-gray-800"
              src={`https://image.tmdb.org/t/p/original${currentMovieDetail.poster_path}`}
              alt={`${currentMovieDetail.original_title} Poster`}
            />
          )}
        </div>

        {/* Details */}
        <div className="md:w-2/3 w-full space-y-6">
          {/* Title + Tagline */}
          <div>
            <h1 className="text-4xl font-bold mb-2">
              {currentMovieDetail?.original_title || "Loading..."}
            </h1>
            {currentMovieDetail?.tagline && (
              <p className="text-gray-400 italic text-lg">{currentMovieDetail.tagline}</p>
            )}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            {currentMovieDetail?.vote_average && (
              <span className="bg-yellow-500 text-black font-bold px-3 py-1 rounded-full shadow-md">
                ⭐ {currentMovieDetail.vote_average} / 10
              </span>
            )}
            {currentMovieDetail?.vote_count && (
              <span>{currentMovieDetail.vote_count} Votes</span>
            )}
            {currentMovieDetail?.runtime && <span>{currentMovieDetail.runtime} min</span>}
            {currentMovieDetail?.release_date && (
              <span>Released: {currentMovieDetail.release_date}</span>
            )}
          </div>

          {/* Genres */}
          {currentMovieDetail?.genres?.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {currentMovieDetail.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-4 py-1 rounded-full bg-gray-800 text-sm border border-gray-600 hover:bg-gray-600 transition"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {/* Synopsis */}
          {currentMovieDetail?.overview && (
            <div>
              <h2 className="text-2xl font-semibold mb-2">🎬 Synopsis</h2>
              <p className="text-gray-300 leading-relaxed">{currentMovieDetail.overview}</p>
            </div>
          )}

          {/* Useful Links */}
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">🔗 Useful Links</h3>
            <div className="flex gap-4 flex-wrap">
              {currentMovieDetail?.homepage && (
                <a
                  href={currentMovieDetail.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-medium transition-all duration-200 inline-flex items-center gap-2"
                >
                  Homepage <i className="fas fa-external-link-alt" />
                </a>
              )}
              {currentMovieDetail?.imdb_id && (
                <a
                  href={`https://www.imdb.com/title/${currentMovieDetail.imdb_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg font-medium text-black inline-flex items-center gap-2"
                >
                  IMDb <i className="fas fa-external-link-alt" />
                </a>
              )}
            </div>
          </div>

          {/* Production Companies */}
          {currentMovieDetail?.production_companies?.length > 0 && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">🏢 Production Companies</h3>
              <div className="flex flex-wrap gap-6">
                {currentMovieDetail.production_companies
                  .filter((company) => company.logo_path)
                  .map((company) => (
                    <div key={company.id} className="text-center">
                      <img
                        src={`https://image.tmdb.org/t/p/original${company.logo_path}`}
                        className="h-12 mx-auto mb-2"
                        alt={company.name}
                      />
                      <p className="text-sm text-gray-400">{company.name}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Movie;




