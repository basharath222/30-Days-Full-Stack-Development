import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { getSession, isLoggedIn, logout } from "../utils/auth";
import styles from "./Navigation.module.css";

const publicLinks = [
  { label: "Home", to: "/" },
  { label: "New Launch", to: "/newLaunch" },
  { label: "Reservation", to: "/reservation" },
];

const authLinks = [
  { label: "Home", to: "/" },
  { label: "New Launch", to: "/newLaunch" },
  { label: "Reservation", to: "/reservation" },
  { label: "Profile", to: "/profile" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [user, setUser] = useState(getSession());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    setUser(getSession());
  }, [location]);

  useEffect(() => {
    const handleAuthChange = () => {
      setLoggedIn(isLoggedIn());
      setUser(getSession());
    };
    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const navLinks = loggedIn ? authLinks : [
    ...publicLinks,
    { label: "Login", to: "/login" },
    { label: "Sign Up", to: "/Signup" },
  ];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink to="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          <span className={styles.logoIcon}>🍽</span>
          <span className={styles.logoText}>Savory Haven</span>
        </NavLink>

        <button
          type="button"
          className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`${styles.navList} ${menuOpen ? styles.navListOpen : ""}`}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {loggedIn && (
            <li className={styles.logoutItem}>
              <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                Logout{user?.name ? ` (${user.name.split(" ")[0]})` : ""}
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
