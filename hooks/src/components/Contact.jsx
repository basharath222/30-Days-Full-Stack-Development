import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function Contact() {
  const {phone,name,details} = useContext(AppContext)
  return (
    <>
    <p>Name: {name}</p>
    <p>Age: {details.age}</p>
    <p>Collage: {details.clg}</p>
    <h3>Contact</h3>
    <p>Phone: {phone}</p>
    
    </>
  )
}
