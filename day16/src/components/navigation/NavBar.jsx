import React from "react";
import styles from "./NavBar.module.css"
import { Link } from "react-router-dom";
export default function NavBar(){
    let list = ["Home", "Services","About Us","Media","Login"]
    return(
        <>
            <nav className={styles.navItems}>
                <ul className={styles.listItems}>
                    {/* <li><a href="#" className={styles.listItem}>Home</a></li>
                    <li><a href="#" className={styles.listItem}>Services</a></li>
                    <li><a href="#" className={styles.listItem}>About Us</a></li>
                    <li><a href="#" className={styles.listItem}>Contact Us</a></li> */}
                    {list.map((val,ind) => (
                        // <li key={ind} ><a href={`#${val.toLowerCase().replaceAll(" ","_")}`} className={styles.listItem}>{val}</a></li>
                        <li key={ind} ><Link to={`/${val.toLowerCase().replaceAll(" ","_")=="home" ? "" : val.toLowerCase().replaceAll(" ","_")}`} className={styles.listItem}>{val}</Link></li>
                    ))}
                </ul>
            </nav>
            
        </>
    )
}