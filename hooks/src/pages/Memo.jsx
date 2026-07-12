import React, { useState , useMemo} from 'react'

export default function Memo() {
    const [number,setNumber] = useState(0)
    const [count,setCount] = useState(0)
    const handleCount = () =>{
        setCount(count + 1)
    }
    const handleCube = useMemo(()=>{
        console.log("Calculation Done!")
        const val = Math.pow(number,3)
        return val;
    },[number])
  return (
    <>
    <input type="number" onChange={(e) => setNumber(Number(e.target.value))}/>
    <h3>Cube of the Number: {handleCube}</h3>
    <hr />
    <h2>Count: {count}</h2>
    <button onClick={handleCount}>Increase</button>
    </>
  )
}
