import React from 'react'
import { BrowserRouter, Routes , Route } from "react-router-dom";
import Header from './components/Header';
import Home from './pages/Home';
import Card from './components/Card';
import MovieList from './components/MovieList';
import Movie from './pages/Movie';
const App = () => {
  return (
    <div className="Appli">
        <Header />
        <Routes>
            <Route index element={<Home />}></Route>
            <Route path="movie/:id" element={<Movie />}></Route>
            <Route path="movies/:type" element={<MovieList />}></Route>
            <Route path="/*" element={<h1>Error Page</h1>}></Route>
        </Routes>
    </div>
  )
}

export default App
