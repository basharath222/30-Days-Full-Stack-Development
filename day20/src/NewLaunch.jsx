import React from "react";
import { Link } from "react-router-dom";
import Navigation from "./components/Navigation";
import styles from "./NewLaunch.module.css";

const newItems = [
  {
    title: "Lobster Bisque",
    category: "Starter",
    description: "Rich creamy soup with fresh Maine lobster, saffron, and a touch of cognac.",
    price: "$18",
    rating: "4.9 ★",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
  },
  {
    title: "Herb-Crusted Lamb",
    category: "Main Course",
    description: "Slow-roasted lamb rack with rosemary crust, mint jus, and roasted root vegetables.",
    price: "$36",
    rating: "4.8 ★",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
  },
  {
    title: "Miso Glazed Cod",
    category: "Seafood",
    description: "Atlantic cod glazed with white miso, served on edamame purée with pickled ginger.",
    price: "$32",
    rating: "4.9 ★",
    image: "https://plus.unsplash.com/premium_photo-1671809039835-fd2073cb956a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Burnt Basque Cheesecake",
    category: "Dessert",
    description: "Silky caramelized cheesecake with berry compote and vanilla bean cream.",
    price: "$14",
    rating: "5.0 ★",
    image: "https://images.unsplash.com/photo-1635327173748-5fe11b795610?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Truffle Mushroom Risotto",
    category: "Vegetarian",
    description: "Arborio rice with wild mushrooms, black truffle oil, and aged parmesan crisps.",
    price: "$26",
    rating: "4.7 ★",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
  },
  {
    title: "Smoked Old Fashioned",
    category: "Beverage",
    description: "Bourbon cocktail smoked with applewood, orange bitters, and maple syrup.",
    price: "$16",
    rating: "4.8 ★",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80",
  },
];

export default function NewLaunch() {
  return (
    <div className={styles.page}>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.header}>
          <span className={styles.badge}>Just Launched</span>
          <h1 className={styles.title}>New Season Menu</h1>
          <p className={styles.subtitle}>
            Discover our latest culinary creations — limited-time dishes crafted by Chef Antoine
            for this season&apos;s tasting experience.
          </p>
        </div>

        <div className={styles.grid}>
          {newItems.map((item) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.imageWrap}>
                <span className={styles.newTag}>New</span>
                <img src={item.image} alt={item.title} className={styles.image} loading="lazy" />
              </div>
              <div className={styles.body}>
                <span className={styles.category}>{item.category}</span>
                <h2 className={styles.cardTitle}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
                <div className={styles.footer}>
                  <span className={styles.price}>{item.price}</span>
                  <span className={styles.rating}>{item.rating}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <h2>Want to Try These Dishes?</h2>
          <p>Reserve your table now and be among the first to experience our new menu.</p>
          <Link to="/reservation" className={styles.ctaBtn}>Make a Reservation</Link>
        </div>
      </main>
    </div>
  );
}
