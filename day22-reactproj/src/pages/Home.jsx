import React, { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'
import { searchMovies, getMovies } from '../services/api'
import '../css/Home.css'
export default function Home() {
    const [search,setSearch] = useState("")
    // const movies = [
    //     {id:1,name:"Teach you a lesson", release:"2026", imgurl:"https://thf.bing.com/th?id=OIF.4PyXcgu%2fu7qkKxTq4TaGxQ&cb=thfc1falcon3&rs=1&pid=ImgDetMain&o=7&rm=3"},
    //     {id:2,name:"Lovely Runner", release:"2024", imgurl:"https://tse2.mm.bing.net/th/id/OIP.2MSwiLD3E-TfimDCPnt4cAHaK5?cb=thfc1falcon3&rs=1&pid=ImgDetMain&o=7&rm=3"},
    //     {id:3,name:"True Beauty", release:"2020", imgurl:"https://tse1.explicit.bing.net/th/id/OIP.m30KLWNZKv6vqOSTQ9B4FQHaLH?cb=thfc1falcon3&rs=1&pid=ImgDetMain&o=7&rm=3"},
    //     {id:4,name:"Perfect Crown", release:"2026", imgurl:"https://images.justwatch.com/poster/343798464/s718/perfect-crown.jpg"},
    //     {id:5,name:"WonderFools", release:"2026", imgurl:"https://d2v0j9zp5u17nn.cloudfront.net/wp-content/uploads/2026/04/17111828/670640604_1277563287833759_1836822329574674611_n-819x1024.jpg"}

    // ];
    const [movies,setMovies] = useState([]);
    const [error,setError] = useState(null);
    const [loading,setLoading] = useState(false);

    useEffect(()=>{
        const loadMovies = async() =>{
            try{
                const popularMovie = await getMovies();
                setMovies(popularMovie);
            }
            catch(err){

                setError("Failed to load movies");
            }
            finally{
                setLoading(false);
            }
        }
        loadMovies()
    },[])

    const handleSearch = async(e) =>{
        e.preventDefault();
        if(!search.trim()) return;
        if(loading) return;

        setLoading(true);
        try{
            const searchResults = await searchMovies(search);
            setMovies(searchResults);
            setError(null);
        }
        catch(err){
            setError("Failed to search movies");
        }
        finally{
            setLoading(false);
        }
    }
    const handleChange = (e) =>{
        setSearch(e.target.value)
    }
  return (
    <div className='home'>
        <form className="search-form" onSubmit={handleSearch}>
            <input type="text" placeholder='Search For movies...' className='search-input' value={search} onChange={handleChange}/>
            <button type='submit' className='search-submit' >Search</button>
        </form>
    <div className="movie-grid">
        {movies.map((movie) => (
            <MovieCard key={movie.id} movie = {movie}/>
        ))}
    </div>
    </div>
  )
}
