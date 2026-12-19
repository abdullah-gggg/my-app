export default function Featured() {
  return (
    <section className="container">
      <h2>Featured</h2>
      <div className="cards">
        <div className="card"><h3>Fast</h3><p>Pages change without reloading.</p></div>
        <div className="card"><h3>Secure</h3><p>Sign in and sign up with Firebase.</p></div>
        <div className="card"><h3>Simple</h3><p>Add, edit and delete your own data.</p></div>
      </div>
    </section>
  );
}