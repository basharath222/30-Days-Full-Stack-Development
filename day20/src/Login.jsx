import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import { getSession, login } from "./utils/auth";
import styles from "./Auth.module.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (getSession()) {
      navigate("/profile", { replace: true });
      return;
    }

    if (location.state?.fromSignup) {
      setMessage({
        type: "success",
        text: "Account created successfully! Please login with your credentials.",
      });
    } else if (location.state?.message) {
      setMessage({ type: "info", text: location.state.message });
    }
  }, [location.state, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (message.text) setMessage({ type: "", text: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    const result = login({
      email: form.email,
      password: form.password,
    });

    if (result.success) {
      setMessage({ type: "success", text: result.message });
      setTimeout(() => navigate("/profile"), 1000);
    } else if (result.redirectToSignup) {
      setMessage({ type: "error", text: result.message });
    } else {
      setMessage({ type: "error", text: result.message });
    }

    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>
            Login with the email and password you used during signup.
          </p>

          {message.text && (
            <p className={`${styles.message} ${styles[message.type]}`}>
              {message.text}
              {message.type === "error" && message.text.includes("signup") && (
                <>
                  {" "}
                  <Link to="/Signup" className={styles.link}>Go to Signup</Link>
                </>
              )}
            </p>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                className={styles.input}
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className={styles.footerText}>
            Don&apos;t have an account?{" "}
            <Link to="/Signup" className={styles.link}>Sign up first</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
