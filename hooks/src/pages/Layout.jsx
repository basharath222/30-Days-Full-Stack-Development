import React, { useEffect, useLayoutEffect } from 'react'

export default function Layout() {
    useEffect(()=>{
        console.log("Useffect")
    },[])
    useLayoutEffect(()=>{
        console.log("UseLayout")
    },[])
  return (
    <>
    <h2>Text Message</h2>
    
    
    </>
  )
}
