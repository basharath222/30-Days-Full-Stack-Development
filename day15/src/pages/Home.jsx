import React, { useRef } from "react";
import Navigation from "../components/navigation/Navigation";
import Card from "../components/cards/Card";
import styles from './Home.module.css';

export default function Home(){
    const scrollRef = useRef(null);

    const sample = [
        {name:"Basharath",email:"bash@gmail.com",review:"Nice Product",rating:"5"},
        {name:"Anu",email:"anu@gmail.com",review:"Worst Product",rating:"2"},
        {name:"Charu",email:"charu@gmail.com",review:"good Product",rating:"4"},
        {name:"Farz",email:"farz@gmail.com",review:"Waste of money",rating:"1"},
        {name:"Kavya",email:"kavya@gmail.com",review:"Never want to buy again",rating:"3"}
    ];

    const scroll = (direction) => {
        if (scrollRef.current) {
            // Adjust the 300 to match roughly your card's width
            const scrollAmount = direction === 'left' ? -300 : 300;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <>
            <Navigation />
            
            {/* Optional Arrow Buttons */}
            

            <div ref={scrollRef} className={styles.cardsBox}>
                {sample.map((mem, ind) => (
                    <Card key={ind} name={mem.name} email={mem.email} review={mem.review} rating={mem.rating}/>
                ))}
            </div>
            <div className={styles.buttonContainer}>
                <button onClick={() => scroll('left')}>◀</button>
                <button onClick={() => scroll('right')}>▶</button>
            </div>
        </>
    );
}