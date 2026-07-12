import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "./components/Navigation";
import { addReservation, getSession, isLoggedIn } from "./utils/auth";
import styles from "./Reservation.module.css";

export default function Reservation() {
  // 1. Initialize session once using a state initializer function
  const [session] = useState(() => getSession());

  const [form, setForm] = useState({
    name: session?.name || "",
    email: session?.email || "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "Casual Dining",
    requests: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  // 2. Safely extract primitive properties to avoid infinite reference-loops
  const sessionName = session?.name;
  const sessionEmail = session?.email;

  useEffect(() => {
    if (sessionName || sessionEmail) {
      setForm((prev) => ({
        ...prev,
        name: sessionName || "",
        email: sessionEmail || "",
      }));
    }
  }, [sessionName, sessionEmail]); // Dependencies are now strings, not a changing object reference

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (message.text) setMessage({ type: "", text: "" });
  };

  // ... rest of your handleSubmit and return JSX stay exactly the same
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.date || !form.time) {
      setMessage({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    addReservation(form);
    setMessage({
      type: "success",
      text: "Reservation confirmed! You can view it on your profile.",
    });
    setForm((prev) => ({
      ...prev,
      phone: "",
      date: "",
      time: "",
      guests: "2",
      occasion: "Casual Dining",
      requests: "",
      name: session?.name || prev.name,
      email: session?.email || prev.email,
    }));
  };

  return (
    <div className={styles.page}>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>Reserve a Table</h1>
          <p className={styles.subtitle}>
            Book your dining experience at Savory Haven. We look forward to serving you.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.formCard}>
            <h2>Booking Details</h2>

            {message.text && (
              <p className={`${styles.message} ${styles[message.type]}`}>
                {message.text}
                {message.type === "success" && isLoggedIn() && (
                  <>
                    {" "}
                    <Link to="/profile" style={{ color: "#d4a574" }}>View Profile</Link>
                  </>
                )}
              </p>
            )}

            {!isLoggedIn() && (
              <p className={`${styles.message} ${styles.error}`} style={{ opacity: 0.85 }}>
                Tip: <Link to="/login" style={{ color: "#d4a574" }}>Login</Link> to track reservations on your profile.
              </p>
            )}

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={styles.input}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={styles.input}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={styles.input}
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="date">Date *</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    className={styles.input}
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="time">Time *</label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    className={styles.input}
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="guests">Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    className={styles.select}
                    value={form.guests}
                    onChange={handleChange}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="occasion">Occasion</label>
                  <select
                    id="occasion"
                    name="occasion"
                    className={styles.select}
                    value={form.occasion}
                    onChange={handleChange}
                  >
                    <option>Casual Dining</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Business Meeting</option>
                    <option>Date Night</option>
                    <option>Celebration</option>
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="requests">Special Requests</label>
                <textarea
                  id="requests"
                  name="requests"
                  className={styles.textarea}
                  placeholder="Allergies, seating preference, etc."
                  value={form.requests}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>Confirm Reservation</button>
            </form>
          </div>

          <aside className={styles.infoCard}>
            <h2>Restaurant Info</h2>
            <ul className={styles.infoList}>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <div>
                  <h3>Location</h3>
                  <p>42 Gourmet Avenue, Culinary District, New York, NY 10001</p>
                </div>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>📞</span>
                <div>
                  <h3>Contact</h3>
                  <p>+1 (555) 123-4567<br />reservations@savoryhaven.com</p>
                </div>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>👔</span>
                <div>
                  <h3>Dress Code</h3>
                  <p>Smart casual. Jackets recommended for evening service.</p>
                </div>
              </li>
              <li className={styles.infoItem}>
                <span className={styles.infoIcon}>⏱</span>
                <div>
                  <h3>Reservation Policy</h3>
                  <p>Please arrive 10 minutes early. Cancellations require 24 hours notice.</p>
                </div>
              </li>
            </ul>

            <div className={styles.hours}>
              <h3>Opening Hours</h3>
              <p>Mon – Thu: 11:00 AM – 10:00 PM</p>
              <p>Fri – Sat: 11:00 AM – 11:00 PM</p>
              <p>Sunday: 10:00 AM – 9:00 PM</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
