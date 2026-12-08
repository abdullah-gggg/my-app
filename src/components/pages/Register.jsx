export default function Register() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Sign Up</h1>
      <form style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 320 }}>
        <input type="text" placeholder="Full name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Create Account</button>
      </form>
    </main>
  );
}