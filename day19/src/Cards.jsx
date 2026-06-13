import React from 'react'
import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
export default function Cards() {

//   const [prod, setProd] = useState([]);

//   const fetchdata = async () =>{
//     try{
//         let res = await fetch("https://dummyjson.com/products")
//         let data = await res.json()
//         setProd(data.products)
//     }
//     catch(e){
//         console.log(e);
//     }
    
//   }
//   useEffect(()=>{
//     fetchdata()
//   },[])
//   console.log(prod)
//   return (
//     <>
//     {prod.map((item, index) => (
//         <div key={index}>
//             <h1>{item.title}</h1>
//             <p>{item.description}</p>
//         </div>
//     ))}
//     </>
//   )
//Path Param

let {country} = useParams();
const obj = {
    india: {name:"India",
    population:"1.4 billion",
    language:"Hindi"},

    china: {name:"China",
    population:"2.3 billion",
    language:"Chinese"},

    usa: {name:"USA",
    population:"2.2 billion",
    language:"English"}

}
return(
    <>
    <div>
        <h1>{obj[country]?.name}</h1>
        <h2>{obj[country]?.population}</h2>
        <h2>{obj[country]?.language}</h2>
    </div>
    </>
)
}
