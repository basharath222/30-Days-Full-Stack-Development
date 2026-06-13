import React,{useEffect, useState, useRef} from 'react'
import './App.css'
export default function App() {
  const [count, setCount] = useState(0)
  const [times,setTimes] = useState(0)
  // const [uname,setUname] = useState('')
  // const [email,setEmail] = useState('')
  let nameref = useRef('null')
  let emailref = useRef('null')

  const [time,setTime] = useState(0)
  const [isRun, setIsRun] = useState(false)

  useEffect(()=>{
    let inter = null
    if(isRun){
         inter = setInterval(()=>{
      setTime(prev => prev+1)
    },1000)

    }
    else{
      clearInterval(inter)
    }
    return () => clearInterval(inter)
    
  },[isRun])

  const hour = Math.floor(time/3600)
  const min = Math.floor((time%3600)/60)
  const sec = time%60


  const formtime = (num) => String(num).padStart(2,'0')

  const handleStartStop = () =>{
    setIsRun(!isRun)
  }

  const handleReset = () =>{
    setIsRun(false)
    setTime(0)
  }


  const increment =()=>{
    setCount(count+1);
    console.log("Count: ",count)
  }
  const decrement =()=>{
    setCount(count-1);
    console.log("Count: ",count)
  }
  const reseting =()=>{
    setCount(0);
    console.log("Count: ",count)
  }
  
  useEffect(()=>{
    // const interval = setInterval(()=>{
    //   setTimes(prevTime => prevTime+1);
    // },1000);
    // return () => clearInterval(interval)
    const interval = setTimeout(()=>{
      setTimes(prevTime => prevTime+1);
    },1000)
    return ()=> clearTimeout(interval)
  },[times]);

  // let handleChange = (e) =>{
  //   if(e.target.id === "uname"){
  //     setUname(e.target.value)
  //     console.log(e.target.value)
  //   }
  //   else if(e.target.id === "email"){
  //     setEmail(e.target.value)
  //     console.log(e.target.value)
  //   }
  // }
  let handleSubmit = (e) =>{
    e.preventDefault();
    // console.log("Form Successfully submitted for ",uname," with ",email)
     console.log("Form Successfully submitted for ",nameref.current.value," with ",emailref.current.value)
    
  }
  return (
    <>
    <div className='counter'>
      <div className='container'>
      <h2>Time Spend in sec: {times}</h2>
      <h1>Counter</h1>  
      <p>Count: {count} </p>
      <div className="btns">
        <button onClick={increment}>Increament</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reseting}>Reset</button>
      </div>
      
    </div>
    </div>
    <form action="" className='uform' onSubmit={handleSubmit}>
      <div className="uformContent">
        <label htmlFor="uname">Name</label>
      {/* <input type="text" id='uname' name="uname" placeholder='Enter Your Full Name' onChange={handleChange}/> */}
      <input type="text" id='uname' name="uname" placeholder='Enter Your Full Name' ref={nameref}/>
      <br />
      <label htmlFor="email">Email</label>
      {/* <input type="email" id='email' name="email" placeholder='Enter Your Gmail' onChange={handleChange}/> */}
      <input type="email" id='email' name="email" placeholder='Enter Your Gmail' ref={emailref}/>
      <br />
      <button type='submit'>Submit</button>
      </div>
      
    </form>

    <div className="clock">
      <div className="clockContent">
        <h1>{formtime(hour)} : {formtime(min)} : {formtime(sec)}</h1>
        <div className="clockbtns">
          <button onClick={handleStartStop}>{isRun ? 'Stop' : 'Start'}</button>
        {/* <button onClick={handleStartStop}>Stop</button> */}
        <button onClick={handleReset}>Reset</button>
        </div>
        
      </div>
    </div>
    </>
    
    
  )
}
