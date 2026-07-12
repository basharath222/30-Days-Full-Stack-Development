import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import { findUserByEmail, getSession, getUserReservations } from "./utils/auth";
import styles from "./Profile.module.css";

function formatDate(isoString) {
  if (!isoString) return "—";
  return new Date(isoString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      navigate("/login", {
        replace: true,
        state: { message: "Please login to view your profile." },
      });
      return;
    }

    const fullUser = findUserByEmail(session.email) || session;
    setUser(fullUser);
    setReservations(getUserReservations(session.email));
  }, [navigate]);

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={styles.page}>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Profile</h1>
          <p className={styles.subtitle}>Your account details and reservation history at Savory Haven.</p>
        </div>

        <div className={styles.profileCard}>
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>{initials}</div>
            <span className={styles.memberBadge}>Gold Member</span>
            <p>{user.name}</p>
          </div>

          <div className={styles.detailsSection}>
            <h2>Account Details</h2>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Full Name</span>
                <span className={styles.detailValue}>{user.name}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Email</span>
                <span className={styles.detailValue}>{user.email}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Member Since</span>
                <span className={styles.detailValue}>{formatDate(user.createdAt)}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Total Reservations</span>
                <span className={styles.detailValue}>{reservations.length}</span>
              </div>
            </div>
          </div>
        </div>

        <section className={styles.reservationsSection}>
          <h2>Your Reservations</h2>
          {reservations.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No reservations yet.</p>
              <p>
                <Link to="/reservation">Book a table</Link> to see your reservations here.
              </p>
            </div>
          ) : (
            <div className={styles.reservationList}>
              {reservations.map((res) => (
                <article key={res.id} className={styles.reservationCard}>
                  <div className={styles.resField}>
                    <span>Date</span>
                    <p>{res.date}</p>
                  </div>
                  <div className={styles.resField}>
                    <span>Time</span>
                    <p>{res.time}</p>
                  </div>
                  <div className={styles.resField}>
                    <span>Guests</span>
                    <p>{res.guests}</p>
                  </div>
                  <div className={styles.resField}>
                    <span>Occasion</span>
                    <p>{res.occasion || "Dining"}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className={styles.actions}>
          <Link to="/reservation" className={styles.btnPrimary}>Book a Table</Link>
          <Link to="/newLaunch" className={styles.btnSecondary}>View New Menu</Link>
        </div>
      </main>
    </div>
  );
}
