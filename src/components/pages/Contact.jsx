export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    e.target.reset();
  };

  return (
    <main className="container">
      <h2>Contact Us</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea placeholder="Your message" rows={4} required />
        <button className="btn" type="submit">Send</button>
      </form>
    </main>
  );
}