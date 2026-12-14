import { useState } from "react";

const registered = new Set();

const topics = [
  ["New projects", "Announcements when a project joins our portfolio."],
  ["Project updates", "Progress and new features on ongoing work."],
  ["Development notes", "How we build our websites and games."],
];

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  function subscribe(e) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus({ ok: false, text: "You haven't been registered. Enter a valid email, like name@example.com." });
    } else if (registered.has(value)) {
      setStatus({ ok: false, text: "You haven't been registered again. This email is already on the list." });
    } else {
      registered.add(value);
      setStatus({ ok: true, text: "You're registered to the newsletter." });
      setEmail("");
    }
  }

  return (
    <section className="bulletin">
      <h1>What we'll publish</h1>
      {topics.map(([title, text]) => (
        <article key={title}><h2>{title}</h2><p>{text}</p></article>
      ))}
      <form onSubmit={subscribe} noValidate>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Your email" />
        <button>Subscribe</button>
      </form>
      {status && <p role="status" className={status.ok ? "status ok" : "status error"}>{status.text}</p>}
    </section>
  );
}
