import React, {useState, useEffect} from 'react'
import axios from 'axios'

export default function App(){
  const [product, setProduct] = useState(null)
  // const handleFetch = () =>{
  //   fetch("https://dummyjson.com/products").then((res) => res.json()).then((data) => console.log(data)).catch((error) => console.log(error))
  // }
  const handleFetch = async () =>{
    // try{
    //     let res = await fetch ("https://dummyjson.com/products")
    //     let data = await res.json()
    //     setProduct(data.products)

    // } catch (error) {
    //     console.log(error)
    // }
    try{
      let res = await axios.get("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m")
      console.log(res.data)
      setProduct(res.data.current)
    }
    catch(error ){
      console.log(error)
    }
     
  }
  
  useEffect(() => {
    handleFetch()
  }, [])

  return(
    <>
      <p>Fetch API</p>
       <div>
        {product ? (
          <div>
            <h3>Temperature: {product.temperature_2m}°C</h3>
            <p>Wind speed: {product.wind_speed_10m} km/h</p>
            <p>Time: {product.time}</p>
          </div>
        ) : (
          <p>Loading...</p>
        )}
       </div>
    </>
  )
}