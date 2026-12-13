import { useState } from "react";
import { FaLinkedinIn, FaGithub, FaEnvelope, FaFileArrowDown, FaCopy, FaCheck } from "react-icons/fa6";
import { links, profile, contactTopics } from "../data/content";
import Section from "./Section";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ topic: contactTopics[0], name: "", email: "", message: "" });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // No backend: the form opens the visitor's email app with the message filled in.
  const send = (e) => {
    e.preventDefault();
    const subject = `${form.topic} (from ${form.name})`;
    const body = `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  const items = [
    links.linkedin && { label: "LinkedIn", href: links.linkedin, Icon: FaLinkedinIn },
    links.github && { label: "GitHub", href: links.github, Icon: FaGithub },
    links.resume && { label: "Download resume", href: links.resume, Icon: FaFileArrowDown },
  ].filter(Boolean);

  return (
    <Section
      id="contact"
      label="05 / Contact"
      title="Let's build something"
      intro="Have an AI agent, RAG, or automation project in mind, or a role that fits? Send me a message."
    >
      <div className="contact-grid">
        <div className="contact-info hud">
          <h3>{profile.name}</h3>
          <p className="contact-role">{profile.role}</p>
          <p className="contact-meta">{profile.location} · {profile.timezone}</p>

          {links.email && (
            <div className="email-row">
              <a href={`mailto:${links.email}`}>
                <FaEnvelope aria-hidden="true" /> {links.email}
              </a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <FaCheck /> : <FaCopy />}
              </button>
            </div>
          )}

          <ul className="contact-list">
            {items.map(({ label, href, Icon }) => (
              <li key={label}>
                <a className="btn btn-ghost" href={href} target="_blank" rel="noreferrer">
                  <Icon aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="contact-note">Working remotely with teams worldwide.</p>
        </div>

        {links.email && (
          <form className="contact-form hud" onSubmit={send}>
            <h3>Send a message</h3>
            <label>
              Topic
              <select value={form.topic} onChange={set("topic")}>
                {contactTopics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>
                Your name
                <input required value={form.name} onChange={set("name")} />
              </label>
              <label>
                Your email
                <input required type="email" value={form.email} onChange={set("email")} />
              </label>
            </div>
            <label>
              Message
              <textarea required rows="5" value={form.message} onChange={set("message")} />
            </label>
            <button className="btn btn-primary" type="submit">
              Send inquiry
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}
