import React from "react";

export const metadata = {
  title: "Contact",
  description: "Contact page",
};

export default function ContactPage() {
  return (
    <main style={{ padding: "3rem" }}>
      <h1>Contact</h1>
      <p>Tu peux m'écrire via le formulaire ci‑dessous ou par email.</p>

      <form action="/api/contact" method="post" style={{ display: "grid", gap: "1rem", maxWidth: "48rem" }}>
        <label>
          Nom
          <input name="name" type="text" required />
        </label>

        <label>
          Email
          <input name="email" type="email" required />
        </label>

        <label>
          Message
          <textarea name="message" rows={6} required />
        </label>

        <button type="submit">Envoyer</button>
      </form>

      <section style={{ marginTop: "2rem" }}>
        <h2>Autres moyens</h2>
        <p>Email: <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kassimayanjide@gmail.com"}`}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kassimayanjide@gmail.com"}</a></p>
      </section>
    </main>
  );
}
