import React from "react"
import styles from "./Navigation.module.css"
export default function Navigation(){
    let list = ["Home", "Services", "About Us", "Contact Us","FAQ"]
    return(
        <>
            {/* <ul className={styles.listitems}>
                <li className={styles.listitem}>Home</li>
                <li className={styles.listitem}>Services</li>
                <li className={styles.listitem}>About Us</li>
                <li className={styles.listitem}>Contact Us</li>
            </ul> */}

            <ul className={styles.listitems}>
                {
                    list.map((item,ind)=>(
                        <li key={ind} className={styles.listitem}><a href={item}>{item}</a></li>
                    ))
                }
            </ul>
        </>
    )
}