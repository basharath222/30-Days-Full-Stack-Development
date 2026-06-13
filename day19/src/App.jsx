import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Cards from './Cards.jsx'
import Home from './Home.jsx'
export default function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/:country" element={<Cards/>}/>
    </Routes>
    </>
  )
}
