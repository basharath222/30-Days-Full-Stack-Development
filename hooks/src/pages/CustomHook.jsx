import React, { useEffect,useState } from 'react'
import useLocalStorage from '../customhook/useLocalStorage'

export default function CustomHook() {
    const [name,setName] = useLocalStorage('username','')
    const [id,setId] = useLocalStorage('userid','')
    
  return (
    <>
    <input type="text" onChange={(e)=>{setName(e.target.value)}}/>
    <h2>Hello! {name}</h2>
    <input type="text" onChange={(e)=>{setId(e.target.value)}}/>
    <h2>Hello! {id}</h2>
    
    </>
  )
}
