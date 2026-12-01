export default function Navbar({ title = "My App" }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: 16, background: "#222", color: "#fff" }}>
      <strong>{title}</strong>
      <span>Home | About | Contact</span>
    </nav>
  );
}