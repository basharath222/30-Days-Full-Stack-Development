import React from "react";
import NavBar from "../components/navigation/NavBar";
import nature from "../assets/nature.png"
import styles from "./Home.module.css"
import Hero from "./Hero.jsx"
import Services from "./Services"
import About from "./About";
import Media from "./Media";
import Login from "./Login";
import { useNavigate } from "react-router-dom";
export default function Home(){
    let signup = useNavigate();
    const handleSignUp = () =>{
        signup("/login")
    }
    return(
        <>
        <div className={styles.navbar}><NavBar /></div>
        <Hero/>
        <Services/>
        <About/>
        <Media/>
        <Login/>
        <button onClick={handleSignUp}>Sign Up</button>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel corrupti atque provident, quam sint dignissimos repellat itaque ipsam eius dolor quo voluptatum quia explicabo nesciunt labore quasi cumque sapiente. Magnam.
        Blanditiis, ad voluptatem! Optio harum odit officiis dolore ducimus iure eos, inventore vel magni autem natus est voluptatibus quis dolores qui. Magni ullam voluptatem nemo esse officia recusandae deleniti quisquam!</p>
        </>
    )
}