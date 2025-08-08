import React, { useEffect, useState } from 'react';
import Card from './Card';
import { useParams } from 'react-router-dom';

const MovieList = () => {
  const [movieList, setMovieList] = useState([]);
  const { type } = useParams();

  const getData = async () => {
    const res = await fetch(
      `https://api.themoviedb.org/3/movie/${type ? type : "popular"}?api_key=4e44d9029b1270a757cddc766a1bcb63&language=en-US`
    );
    const data = await res.json();
    setMovieList(data.results);
  };

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    getData();
  }, [type]);

  return (
    <div className=" min-h-screen py-4 px-4">
      <h2 className="text-white text-3xl font-bold mb-4 capitalize pl-4 border-l-4 border-yellow-400">
        {type ? type.replace("_", " ") : "Popular"}
      </h2>

      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-1">
          {movieList.map((ele) => (
            <Card key={ele.id} ele={ele} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;

