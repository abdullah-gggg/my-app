import { Link } from "react-router-dom";

export default function Navbar({ title = "My App" }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: 16, background: "#222", color: "#fff" }}>
      <strong>{title}</strong>
      <span style={{ display: "flex", gap: 16 }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Sign In</Link>
        <Link to="/register">Sign Up</Link>
      </span>
    </nav>
  );
}