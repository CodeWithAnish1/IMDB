import React from 'react'
import { Link } from 'react-router-dom'
const Header = () => {
    
  return (
    <div className="Header">
        <div className="HeaderLeft px-6 py-4 flex items-center bg-black">
            <Link to="/"><img className="header_icon h-12 " src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/IMDB_Logo_2016.svg/2560px-IMDB_Logo_2016.svg.png"/></Link>
            <Link to="/movies/popular" className="no-underline "><span className="text-bold text-2xl px-12">Popular</span></Link>
            <Link to="/movies/top_rated" className="no-underline "><span className="text-bold text-2xl px-10">Top Rated</span></Link>
            <Link to="/movies/upcoming" className="no-underline "><span className="text-bold text-2xl px-10">Upcoming</span></Link>
        </div>
    </div>
  )
}

export default Header