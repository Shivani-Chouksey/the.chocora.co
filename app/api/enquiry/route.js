import nodemailer from "nodemailer";

export const runtime = "nodejs";

const clean = (v, max = 1000) => String(v ?? "").slice(0, max).trim();

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (body.website) return Response.json({ ok: true });

  const d = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    qty: clean(body.qty, 80),
    city: clean(body.city, 80),
    occasion: clean(body.occasion, 80),
    date: clean(body.date, 20),
    note: clean(body.note, 2000),
  };

  if (!d.name || !d.company || !d.qty || !/^\S+@\S+\.\S+$/.test(d.email)) {
    return Response.json({ ok: false, error: "Missing or invalid fields" }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    // Not configured: client falls back to mailto.
    return Response.json({ ok: false, error: "Email service not configured" }, { status: 503 });
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const text = [
    "New bulk quote enquiry",
    "",
    `Name: ${d.name}`,
    `Company: ${d.company}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "-"}`,
    `Quantity: ${d.qty}`,
    `City: ${d.city || "-"}`,
    `Occasion: ${d.occasion || "-"}`,
    `Needed by: ${d.date || "-"}`,
    `Notes: ${d.note || "-"}`,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `"the.chocora.co website" <${SMTP_USER}>`,
      to: ENQUIRY_TO || SMTP_USER,
      replyTo: d.email,
      subject: `Bulk Quote Request – ${d.company}`,
      text,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return Response.json({ ok: false, error: "Could not send email" }, { status: 502 });
  }
}
