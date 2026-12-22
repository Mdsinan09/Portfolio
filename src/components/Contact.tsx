import { useState } from "react";
import { Copy } from "lucide-react";
import { PERSONAL_INFO as me } from "../data/portfolioData";
import { Socials } from "./Hero";
export function Contact() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address to copy it manually.");
    }
  }
  return (
    <section id="contact" className="split">
      <h2>Get in touch</h2>
      <div>
        <div className="flex items-center flex-wrap gap-2">
          <a href={"mailto:" + me.email}>{me.email}</a>
          <button className="circle" aria-label="Copy email" onClick={copy}>
            <Copy />
          </button>
        </div>
        <p role="status">{status}</p>
        <a href="tel:+919538887428">+91 95388 87428</a>
        <Socials />
      </div>
    </section>
  );
}
