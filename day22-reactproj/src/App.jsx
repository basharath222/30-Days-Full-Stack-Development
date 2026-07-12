import './css/App.css'
import React from 'react'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import Favourite from './pages/Favourite'
import NavBar from './components/NavBar';
import {MovieProvider} from './context/MovieContext'
export default function App() {
  return (
    <MovieProvider>
    <div className="app-navbar">
      <NavBar/>
    </div>
    <main className='main-content'>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/favourite' element={<Favourite/>}/>
      </Routes>
    </main>
    
    </MovieProvider>
  )
}
