import React from 'react'
import nature from "../assets/nature.png";
import styles from "./Home.module.css";

export default function About() {
  return (
    <>
    <section id="about_us" className={styles.aboutSection}>
            <h2>About Us</h2>
            <p>We are a team of passionate developers commited to delivering High-Quality Solutions</p>
            <p>With years of experience in the industry, we strive to exceed client expectations and deliver exceptional results.</p>
            <p>Team Members: John Doe, Jane Smith, and Bob Johnson</p>
        </section>
    </>
  )
}
