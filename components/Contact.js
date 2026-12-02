"use client";
import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import QRCodeBox from "./QRCodeBox";
import { EMAIL, INSTAGRAM, WHATSAPP_NUMBER } from "@/lib/config";
import { occasionOptions } from "@/lib/data";

const FIELDS = ["name", "company", "email", "phone", "qty", "city", "occasion", "date", "note", "website"];

function toText(d) {
  return (
    "Hello the.chocora.co, I'd like a bulk quote.\n\nName: " + d.name +
    "\nCompany: " + d.company +
    "\nEmail: " + d.email +
    (d.phone ? "\nPhone: " + d.phone : "") +
    "\nQuantity: " + d.qty +
    (d.city ? "\nCity: " + d.city : "") +
    "\nOccasion: " + (d.occasion || "-") +
    (d.date ? "\nNeeded by: " + d.date : "") +
    (d.note ? "\nNotes: " + d.note : "")
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const pendingOccasionRef = useRef("");
  const [formType, setFormType] = useState("order");
  const [msg, setMsg] = useState({ text: "", err: false });
  const [sending, setSending] = useState(false);

  // Occasion cards dispatch this event to pre-fill the form.
  useEffect(() => {
    const h = (e) => {
      if (formType === "order" && formRef.current?.elements.occasion) {
        formRef.current.elements.occasion.value = e.detail;
      } else {
        pendingOccasionRef.current = e.detail;
        setFormType("order");
      }
    };
    window.addEventListener("select-occasion", h);
    return () => window.removeEventListener("select-occasion", h);
  }, [formType]);

  useEffect(() => {
    if (formType === "order" && pendingOccasionRef.current && formRef.current) {
      formRef.current.elements.occasion.value = pendingOccasionRef.current;
      pendingOccasionRef.current = "";
    }
  }, [formType]);

  const val = (n) => formRef.current.elements[n]?.value.trim() || "";

  function collect(type) {
    const f = formRef.current;
    const required = type === "general"
      ? ["name", "phone", "email", "interest", "note"]
      : ["name", "company", "email", "qty"];
    const bad = required.filter((n) => !val(n));
    if (bad.length || !/^\S+@\S+\.\S+$/.test(val("email"))) {
      setMsg({ text: "Please fill all required fields with a valid email.", err: true });
      (bad.length ? f.elements[bad[0]] : f.elements.email).focus();
      return null;
    }
    setMsg({ text: "", err: false });
    const d = {};
    (type === "general" ? ["name", "phone", "email", "interest", "note", "website"] : FIELDS)
      .forEach((k) => (d[k] = val(k)));
    return d;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const type = e.currentTarget.dataset.formType;
    const d = collect(type);
    if (!d || d.website) return; // honeypot
    setSending(true);
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, formType: type }),
      });
      if (!r.ok) throw new Error("api");
      setMsg({ text: "Thank you! Your enquiry has been sent. We will get back to you shortly.", err: false });
      formRef.current.reset();
    } catch {
      const emailBody = type === "general"
        ? `Hello the.chocora.co,\n\nName: ${d.name}\nMobile: ${d.phone}\nEmail: ${d.email}\nInterest: ${d.interest}\nMessage: ${d.note}`
        : toText(d);
      location.href =
        "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(type === "general" ? "Website Enquiry – " + d.name : "Bulk Quote Request – " + d.company) +
        "&body=" + encodeURIComponent(emailBody);
      setMsg({ text: "Opening your email app to send the enquiry…", err: false });
    } finally {
      setSending(false);
    }
  }

  function onWhatsApp() {
    const d = collect(formType);
    if (!d) return;
    const text = formType === "general"
      ? `Hello the.chocora.co, I'd like to make an enquiry.\n\nName: ${d.name}\nMobile: ${d.phone}\nEmail: ${d.email}\nInterest: ${d.interest}\nMessage: ${d.note}`
      : toText(d);
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
    setMsg({ text: "Opening WhatsApp with your request…", err: false });
  }

  return (
    <section className="quote" id="contact">
      <div className="wrap">
        <div className="rv">
          <div className="eyebrow">Enquire</div>
          <h2>Let&apos;s make your gifting <span className="gold">sweeter.</span></h2>
          <p style={{ margin: "20px 0 26px" }}>For bulk orders and collaborations, reach out to us today.</p>
          <a className="btn line" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@the.chocora.co</a>
          {/* <Photo name="closeup" alt="Almond chocolate bar with drizzle" lazy /> */}
             <img
                // ref={ref}
                // className={className}
                alt='logo'
                loading='lazy'
                src='./images/closeup.png'
                // onError={() => setFailed(true)}
              />
          {/* <QRCodeBox /> */}
        </div>

        <form id="form" ref={formRef} className="rv" data-form-type={formType} noValidate onSubmit={onSubmit}>
          <div className="form-toggle" role="tablist" aria-label="Choose enquiry type">
            <button type="button" role="tab" aria-selected={formType === "general"} className={formType === "general" ? "active" : ""} onClick={() => { setFormType("general"); setMsg({ text: "", err: false }); }}>
              General Enquiry
            </button>
            <button type="button" role="tab" aria-selected={formType === "order"} className={formType === "order" ? "active" : ""} onClick={() => { setFormType("order"); setMsg({ text: "", err: false }); }}>
              Make an Order
            </button>
          </div>
          <h3>{formType === "general" ? "Send Us an Enquiry" : "Request a Bulk Quote"}</h3>
          <div className="f">
            {formType === "general" ? (
              <>
                <div><label>Your Name*<input name="name" required autoComplete="name" placeholder="Full name" /></label></div>
                <div><label>Mobile*<input name="phone" type="tel" required autoComplete="tel" placeholder="+91 …" /></label></div>
                <div><label>Email*<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label></div>
                <div><label>Preference / Interest*<input name="interest" required placeholder="e.g. gifting, flavours, collaboration" /></label></div>
                <div className="full"><label>Message*<textarea name="note" rows={3} required placeholder="How can we help?" /></label></div>
                <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </>
            ) : (
              <>
                <div><label>Your Name*<input name="name" required autoComplete="name" placeholder="Full name" /></label></div>
                <div><label>Company*<input name="company" required autoComplete="organization" placeholder="Company name" /></label></div>
                <div><label>Email*<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label></div>
                <div><label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="+91 …" /></label></div>
                <div><label>Quantity*<input name="qty" required placeholder="e.g. 250 boxes" /></label></div>
                <div><label>City<input name="city" autoComplete="address-level2" placeholder="Delivery city" /></label></div>
                <div>
                  <label>Occasion
                    <select name="occasion" defaultValue="">
                      <option value="">Select occasion</option>
                      {occasionOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </label>
                </div>
                <div><label>Needed By<input name="date" type="date" /></label></div>
                <div className="full">
                  <label>Message<textarea name="note" rows={2} placeholder="Preferred chocolates, packaging, branding…" /></label>
                </div>
                <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </>
            )}
          </div>
          <div className="actions">
            <button type="submit" className="btn" id="send" disabled={sending}>{sending ? "Sending…" : "Send Enquiry"}</button>
            <button type="button" className="btn line" id="wa" onClick={onWhatsApp}>WhatsApp</button>
          </div>
          <div id="msg" className={msg.err ? "err" : ""} role="status">{msg.text}</div>
        </form>
      </div>
    </section>
  );
}
