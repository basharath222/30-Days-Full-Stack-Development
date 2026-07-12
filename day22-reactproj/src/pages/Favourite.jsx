import React from 'react'
import '../css/Favourite.css'
import { useMovieContext } from '../context/MovieContext'
import MovieCard from '../components/MovieCard'
export default function Favourite() {

  const {favourites} = useMovieContext()
  if(favourites && favourites.length > 0){
    return (
      <div className='favourite'>
        <h2>Your Favourites</h2>
        <div className="movie-grid">
                {favourites.map((movie) => (
                    <MovieCard key={movie.id} movie = {movie}/>
                ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className='favourite-empty'>
      <h2>No Favourites Yet!</h2>
      <p>Start adding movies in your favourite list</p>
    </div>
  )
  
}
