export default function Contact() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Contact Us</h1>
      <form style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 320 }}>
        <input type="text" placeholder="Your name" />
        <input type="email" placeholder="Your email" />
        <textarea placeholder="Your message" rows={4} />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}