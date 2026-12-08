export default function Login() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Sign In</h1>
      <form style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 320 }}>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}