import React, { useRef } from 'react'

import { useState, useEffect } from 'react'

export default function Effects() {
  const color = useRef(null)
  const [count, setCount] = useState(0)
  const value = useRef(0)
  const handleIncrement = () => {
    setCount(count + 1)
  }
  const handleDecrement = () => {
    setCount(count - 1)
  }
  useEffect(() => {
   value.current = value.current + 1;
  })

  const toggle = () => {
    // Check the current background color directly from the HTML element
    if (color.current.style.backgroundColor === "blue") {
      color.current.style.backgroundColor = "white";
    } else {
      color.current.style.backgroundColor = "blue";
    }
  }
   

  
  return (

    <>
    <button onClick={toggle}>Toggle Color</button>
    <div style={{height:"100vh"}} ref={color}>

       

      <h1>Count: {count}</h1>
      <button onClick={handleIncrement}>Increase</button>
      <button onClick={handleDecrement}>Decrease</button>
      <h3>Rendering: {value.current}</h3>

    </div>
    </>

  )

}