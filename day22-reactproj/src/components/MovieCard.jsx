import React from 'react'
import '../css/MovieCard.css'
import { useMovieContext } from '../context/MovieContext'
export default function MovieCard({movie}) {
    const {addToFavourites,removeFromFavourites,isFavourite} = useMovieContext()

    const favourite = isFavourite(movie.id);



    function handleFavour(e){
        e.preventDefault();
        if(favourite){
            removeFromFavourites(movie.id)
        }
        else{
            addToFavourites(movie)
        }
    }
  return (
    <>
    <div className='movie-card'>
        <div className="movie-poster">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className="movie-overlay">
                
                <button className={`favourite-btn ${favourite ? "active" : ""}`} onClick={handleFavour}>
    ♥</button>
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date?.split("-")[0]}</p>
        </div>
        
        
    </div>
    </>
  )
}
