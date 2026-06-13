import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
export default function Home() {
    const count = ["india","china","usa"]
    const navigate = useNavigate()
    const locate = useLocation()
    let search = new URLSearchParams(locate.search);
    let sort = search.get("sort")
    if(sort === "asc"){
        count.sort((a,b) => a.localeCompare(b))
    }
    else if(sort === "des"){
        count.sort((a,b) => b.localeCompare(a))
    }
    const handleCountry = (country) =>{
        navigate(`/${country}`)
    }

    const handleOrder = (order) =>{
        if(order === "a-z"){
            navigate("/?sort=asc")
        }
        else if(order === "z-a"){
            navigate("?/sort=des")
        }
    }

  return (
    <>
    <h1>Welcome to Country details sight</h1>
    <a href="/india">India</a><br />
    <a href="/china">china</a><br />
    <a href="/usa">usa</a><br />

    
    {count.map((c,ind) => (
        <>
        <button key={ind} onClick={()=>handleCountry(c)}>{c.toUpperCase()}</button><br />
        </>
        
    ))}
    
    <br />
    <button onClick={()=>handleOrder("a-z")}>A-Z</button>
    <button onClick={()=>handleOrder("z-a")}>Z-A</button>
    </>
  )
}
