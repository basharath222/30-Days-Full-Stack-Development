import React from 'react'
import nature from "../assets/nature.png";
import styles from "./Home.module.css";

export default function Media() {
  return (
    <>
    <section id="media" className={styles.mediaSection}>
            <h2>Media</h2>
            <img src={nature} alt="Media Content" />
            <p>Check our latest projects and media coverage.</p>
        </section>
    </>
  )
}
