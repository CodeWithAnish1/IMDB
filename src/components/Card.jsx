import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css';

const Card = ({ ele }) => {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  return (
    <>
      {
        isLoading ? (
          <div>
            <SkeletonTheme color="#202020" highlightColor="#444">
              <Skeleton height={300} duration={2} />
            </SkeletonTheme>
          </div>
        ) : (
          <Link to={`/movie/${ele.id}`}>
            <div className="cards inline-block relative rounded-sm m-0.5 cursor-pointer min-w-[200px] h-[300px] border border-[rgb(99,99,99)] z-0 hover:scale-[1.2] hover:z-[1000] hover:shadow-[rgba(0,_0,_0,_0.25)_0px_54px_55px,_rgba(0,_0,_0,_0.12)_0px_-12px_30px,_rgba(0,_0,_0,_0.12)_0px_4px_6px,_rgba(0,_0,_0,_0.17)_0px_12px_13px,_rgba(0,_0,_0,_0.09)_0px_-3px_5px] transition duration-300">
              <img className="cards__img h-[300px] w-full object-cover" src={`https://image.tmdb.org/t/p/original${ele?.poster_path}`} alt="movie" />
              <div className="cards__overlay absolute top-0 left-0 h-full w-full bg-black/70 px-4 py-3 transition-opacity opacity-0 hover:opacity-100 duration-300 text-white text-start leading-relaxed">
                <div className="card__title text-lg font-bold mb-1">{ele?.original_title}</div>

                <div className="card__runtime text-sm mb-1 flex justify-between items-center">
                  <span>{ele?.release_date}</span>
                  <span className="card__rating flex items-center gap-1">
                    {ele?.vote_average}
                    <i className="fas fa-star text-yellow-400" />
                  </span>
                </div>

                <div className="Card_description text-xs italic mt-2 max-h-[120px] overflow-hidden">
                  {ele?.overview?.slice(0, 180) + "..."}
                </div>
              </div>
            </div>
          </Link>
        )
      }
    </>
  );
};

export default Card;
