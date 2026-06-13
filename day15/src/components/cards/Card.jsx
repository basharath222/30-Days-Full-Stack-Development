import React from 'react'
import styles from './Card.module.css'
export default function Card(props) {
  return (
    <>
    <div className={styles.container}>
        <h1>{props.name}</h1>
        <h3>{props.email}</h3>
        <p>{props.review}</p>
        <p>{props.rating}</p>
    </div>
    </>
  )
}
