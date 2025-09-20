import React from "react";
import BookingForm from "./components/BookingForm";
import "./index.css";

export default function App() {
  return (
    <div>
      <header className="site-header">
        <h1>Kala Kalpavruksha Academy</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#trainers">Trainers</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h2>Welcome to Kala Kalpavruksha Academy 🎨💃</h2>
        <p>Where Talent Meets Training — Dance, Music, Art, Chess & More!</p>
        <a className="btn" href="#book">Book a Slot</a>
      </section>

      <section id="courses" className="section">
        <h2>Our Popular Courses</h2>
        <div className="courses-grid">
          <div className="card">Western Dance</div>
          <div className="card">Bharatanatyam</div>
          <div className="card">Karate</div>
          <div className="card">Chess</div>
          <div className="card">Drawing & Painting</div>
          <div className="card">Music (Guitar, Flute, Tabla)</div>
          <div className="card">Yoga & Zumba</div>
        </div>
      </section>

      <section id="trainers" className="section">
        <h2>Our Trainers</h2>
        <p>Trainer profiles will be listed here (photo, bio, expertise).</p>
      </section>

      <section id="book" className="section">
        <h2>Book a Slot</h2>
        <BookingForm />
      </section>

      <footer className="site-footer">
        <p>📍 KR Puram, Bangalore | 📞 +91-XXXXXXXXXX</p>
        <p>© 2025 Kala Kalpavruksha Academy of Fine Arts</p>
      </footer>
    </div>
  );
}
