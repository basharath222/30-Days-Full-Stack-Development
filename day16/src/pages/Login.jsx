import {React, useRef} from 'react'
import styles from "./Home.module.css";
export default function Login() {

  const unameRef = useRef(null)
  const emailRef = useRef(null)

  const handleSave = (e) =>{
    e.preventDefault();
    const unames = unameRef.current.value;
    const emails = emailRef.current.value;

    localStorage.setItem("User name", unames)
    localStorage.setItem("email", emails)
    sessionStorage.setItem("User name", unames)
    sessionStorage.setItem("email", emails)


  }

  const handleDelete = (e) =>{
    e.preventDefault()
    localStorage.removeItem("User name")
    localStorage.removeItem("email")
  }

  return (
    <>
    <section id="login" className={styles.loginSection}>
            <h2>Login</h2>
            <div className="unameBlock">
                <label htmlFor="uname">Name: </label>
                <input type="text" name="" id="" ref={unameRef} />
            </div>
            
            <div className="emailBlock">
                <label htmlFor="email">Email: </label>
                <input type="email" ref={emailRef}/>
            </div>
            <button type="submit" onClick={handleSave}>Login</button>
            <button type='submit' onClick={handleDelete}>Logout</button>
        </section>
    </>
  )
}
