import React from 'react'
import styles from './App.module.css';
import { useState } from 'react';
import axios from 'axios';
export default function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  const handleChange = (e) =>{
    let name = e.target.name;
    let val = e.target.value;
    if(name =="user"){
      setName(val);
      
    }
    else if(name =="email"){
      setEmail(val);
      
    }
    else if(name =="password"){
      setPassword(val);
      
    }
    else if(name =="age"){
      setAge(val);
      
    }
    else {
      setPhone(val);
      
    }

  }
  const handleSubmit = async(e) =>{
    e.preventDefault();
    let payload = {name,email,password,age,phone};
    let response = await axios.post("/api/sample1",payload,{headers:{"Content-Type":"application/json"}});
    console.log(response);
  }

  return (
    <>
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.item}>
        <label htmlFor="user">Name</label>
      <input type="text" name="user" id="user" onChange={handleChange} />
      <br />
      </div>
      <div className={styles.item}>
        <label htmlFor="email">Email</label>
      <input type="email" name="email" id="email" onChange={handleChange} /><br />
      </div>
      <div className={styles.item}>
        <label htmlFor="pass">Password</label>
      <input type="password" name="password" id="pass" onChange={handleChange} /><br />
      </div>
      <div className={styles.item}>
        <label htmlFor="age">Age</label>
      <input type="number" name="age" id="age" onChange={handleChange} /><br />
      </div>
      <div className={styles.item}>
        <label htmlFor="phone">Phone</label>
      <input type="text" name="phone" id='phone' onChange={handleChange}/><br />
      </div>

      <button type='submit'>Submit</button>
    </form>
    </>
  )
}
