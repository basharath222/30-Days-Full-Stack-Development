import React from 'react'
import styles from "./Home.module.css";

export default function Services() {
  return (
    <>
    <section id="services" className={styles.servicesSection}>
        
            <h2>Our Services</h2>
            <ul>
                <li>Web Development</li>
                <li>App Development</li>
                <li>UI/UX Design</li>
                <li>Artificial Intelligence</li>
            </ul>
        </section>
    </>
  )
}
