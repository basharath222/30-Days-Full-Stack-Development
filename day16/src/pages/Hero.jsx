import React from 'react'
import nature from "../assets/nature.png";
import styles from "./Home.module.css";

export default function Hero() {
  return (
    <>
    <section id="home" className={styles.heroSection}>
            <img src={nature} alt="Hero Image" />
            <h2>This is the hero section</h2>
            <p>Welcome to our Website! Discover Our Services and Learn more about us</p>
    </section>
    </>
  )
}
