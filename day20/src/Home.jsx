import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Navigation from "./components/Navigation";
import { isLoggedIn } from "./utils/auth";
import styles from "./Home.module.css";

const featuredDishes = [
  {
    tag: "Chef's Special",
    title: "Truffle Risotto",
    text: "Creamy arborio rice infused with black truffle and aged parmesan.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
  },
  {
    tag: "Popular",
    title: "Grilled Salmon",
    text: "Atlantic salmon with herb butter, roasted vegetables, and lemon glaze.",
    price: "$28",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
  },
  {
    tag: "New",
    title: "Wagyu Steak",
    text: "Premium wagyu with garlic mash, seasonal greens, and red wine jus.",
    price: "$42",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80",
  },
];

export default function Home() {
  const location = useLocation();
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    const handleAuthChange = () => setLoggedIn(isLoggedIn());
    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, [location]);

  return (
    <div className={styles.page}>
      <Navigation />

      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroContent}>
          <span className={styles.badge}>Fine Dining Experience</span>
          <h1 className={styles.heroTitle}>
            Taste the Art of <span>Exquisite</span> Cuisine
          </h1>
          <p className={styles.heroText}>
            Welcome to Savory Haven — where every dish tells a story of passion,
            fresh ingredients, and unforgettable flavors crafted by our award-winning chefs.
          </p>
          <div className={styles.heroActions}>
            <Link to="/newLaunch" className={styles.btnPrimary}>
              Explore New Menu
            </Link>
            <Link to="/reservation" className={styles.btnSecondary}>
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.featured}`}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Our Menu</span>
          <h2 className={styles.sectionTitle}>Featured Dishes</h2>
          <p className={styles.sectionDesc}>
            Handpicked favorites from our kitchen, prepared fresh daily with locally sourced ingredients.
          </p>
        </div>

        <div className={styles.cardGrid}>
          {featuredDishes.map((dish) => (
            <article key={dish.title} className={styles.card}>
              <div className={styles.cardImageWrap}>
                <div
                  className={styles.cardImage}
                  style={{ backgroundImage: `url(${dish.image})` }}
                  role="img"
                  aria-label={dish.title}
                />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardTag}>{dish.tag}</span>
                <h3 className={styles.cardTitle}>{dish.title}</h3>
                <p className={styles.cardText}>{dish.text}</p>
                <span className={styles.cardPrice}>{dish.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.experience}>
        <div className={styles.experienceImage} role="img" aria-label="Restaurant dining ambiance" />
        <div className={styles.experienceContent}>
          <span className={styles.sectionLabel}>Why Choose Us</span>
          <h2>An Unforgettable Dining Experience</h2>
          <p>
            From intimate dinners to grand celebrations, Savory Haven offers warm hospitality,
            elegant ambiance, and a menu that celebrates global flavors with a modern twist.
          </p>
          <p>
            Join us for seasonal tasting menus, live music on weekends, and exclusive chef's table events.
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>15+</span>
              <span className={styles.statLabel}>Years of Excellence</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>50+</span>
              <span className={styles.statLabel}>Signature Dishes</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>4.9</span>
              <span className={styles.statLabel}>Guest Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to Dine With Us?</h2>
        <p>
          {loggedIn
            ? "Welcome back! Book a table or explore our latest menu items."
            : "Create an account to book tables, track orders, and get early access to our new launches."}
        </p>
        <div className={styles.heroActions}>
          {loggedIn ? (
            <>
              <Link to="/reservation" className={styles.btnPrimary}>
                Book a Table
              </Link>
              <Link to="/profile" className={styles.btnSecondary}>
                View Profile
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.btnPrimary}>
                Login
              </Link>
              <Link to="/Signup" className={styles.btnSecondary}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Savory Haven Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}
