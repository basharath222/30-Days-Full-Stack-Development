import React, { useState, useReducer} from 'react'

export default function Reducer() {
    
    const initialState = {count:0}

    const reducer = (state, action) =>{
        switch(action.type){
            case "increase":{
                return {count: state.count + 1};
            }
                
            case "decrease":{
                return {count: state.count - 1};
            }
            case "input":
                return  {count: action.payload}   
            default:{
                return state;
            }
                
        }
    }

    const [state, dispatch] = useReducer(reducer,initialState)

    // const [count,setCount] = useState(0)
    // const increase = () =>{
    //     setCount(count=>count+1)
    // }
    // const decrease = () =>{
    //     setCount(count=>count-1)
    // }
  return (
    <>
    <h1>COUNTER: {state.count}</h1>
    <button onClick={()=>dispatch({type:"increase"})}>Increase</button>
    <button onClick={()=>dispatch({type:"decrease"})}>decrease</button>
    <br />
    <input value={state.count}  type="number" onChange={(e)=>dispatch({type:"input",payload:e.target.value})} />
    </>
  )
}
