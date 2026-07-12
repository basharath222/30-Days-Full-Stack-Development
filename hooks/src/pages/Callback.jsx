import React, { useCallback } from 'react'
import { useState } from 'react';
import Header from '../components/Header';
export default function Callback() {
    const [count,setCount] = useState(0);
    const newfn = useCallback(()=>{ return count;},[count])



  return (
    <>
    <Header newfn= {newfn}/>
    <h1>Count: {count}</h1>
    <button onClick={()=>{
        setCount(count+1)
    }}>Click me </button>
    </>
  )
}
