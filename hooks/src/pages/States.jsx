import React from 'react'
import { useState } from 'react'
export default function States() {
    const [color, SetColor] = useState("Red");
    const [student, setStudent] = useState({
        name:"Basharath",
        age: 20,
        isLoggedIn: false
    })
    let log = student.isLoggedIn ? "LogOut" : "Login";
    const changeLog = () =>{
        setStudent({
            ...student,
            isLoggedIn: !student.isLoggedIn
        })
        

    }

    const changeColor = () =>{
        if (color === "Red") {
            SetColor("Blue");
        } else {
            SetColor("Red");
        }
    }
  return (
    <>
    <div style = {{backgroundColor: color}}>
        <h1 style = {{color: "white"}}>Color : {color}</h1>
        <button onClick={changeColor}>Change Color</button>
    </div>
    <div className='UpdateObj'>
        <h2>Name:{student.name}</h2>
        <h2>Age:{student.age}</h2>
        <h2>Log : {student.isLoggedIn.toString()}</h2>
        <button onClick={changeLog}>{log}</button>
    </div>
    
    </>
  )
}
