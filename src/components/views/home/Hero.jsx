import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <h1>Welcome to My App</h1>
      <p>A simple website built with React, React Router and Firebase.</p>
      <Link to="/signup" className="btn">Get Started</Link>
    </section>
  );
}