import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus(null);
  };

  function send(e) {
    e.preventDefault();
    try {
      const messages = JSON.parse(localStorage.getItem("messages") || "[]");
      messages.push({ ...form, sentAt: new Date().toISOString() });
      localStorage.setItem("messages", JSON.stringify(messages));
      setStatus({ ok: true, text: "Your message has been sent." });
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus({ ok: false, text: "Your message couldn't be sent. Please try again." });
    }
  }

  return (
    <section className="contact">
      <div>
        <h1>Contact us</h1>
        <p>Have a project in mind or want to learn more about our services? Our inbox is always open. Let’s discuss how our team can bring your vision to life.</p>
      </div>
      <form onSubmit={send}>
        <label>Your name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Your email<input name="email" type="email" value={form.email} onChange={change} required /></label>
        <label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required /></label>
        <button>Send message</button>
        {status && <p role="status" className={status.ok ? "status ok" : "status error"}>{status.text}</p>}
      </form>
    </section>
  );
}
