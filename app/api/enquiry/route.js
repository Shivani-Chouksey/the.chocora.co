import nodemailer from "nodemailer";

export const runtime = "nodejs";

const clean = (v, max = 1000) => String(v ?? "").slice(0, max).trim();
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

function emailHtml(formType, d) {
  const isGeneral = formType === "general";
  const title = isGeneral ? "New general enquiry" : "New order enquiry";
  const details = isGeneral
    ? [
        ["Name", d.name],
        ["Mobile", d.phone],
        ["Email", d.email],
        ["Preference / Interest", d.interest],
        ["Message", d.note],
      ]
    : [
        ["Name", d.name],
        ["Company", d.company],
        ["Email", d.email],
        ["Phone", d.phone || "-"],
        ["Quantity", d.qty],
        ["City", d.city || "-"],
        ["Occasion", d.occasion || "-"],
        ["Needed by", d.date || "-"],
        ["Notes", d.note || "-"],
      ];
  const rows = details.map(([label, value]) => `
    <tr>
      <td style="padding:13px 16px;border-bottom:1px solid #eee6d9;color:#8a6943;font-family:Arial,sans-serif;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;vertical-align:top;width:34%;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:13px 16px;border-bottom:1px solid #eee6d9;color:#332116;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;word-break:break-word;vertical-align:top;">
        <div style="white-space:pre-wrap;">${escapeHtml(value)}</div>
      </td>
    </tr>`).join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#f4efe7;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      ${escapeHtml(title)} received through the.chocora.co
    </div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f4efe7;">
      <tr>
        <td align="center" style="padding:36px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background-color:#fffdf9;border:1px solid #e8ddcc;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:30px 32px;background-color:#24130c;border-bottom:4px solid #d4a86a;">
                <div style="color:#f0d3a0;font-family:Georgia,serif;font-size:25px;letter-spacing:1px;">the.chocora.co</div>
                <div style="margin-top:7px;color:#c9b49b;font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Handcrafted with love</div>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 32px 18px;">
                <div style="color:#9a6c34;font-family:Arial,sans-serif;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Website notification</div>
                <h1 style="margin:9px 0 8px;color:#24130c;font-family:Georgia,serif;font-size:27px;font-weight:normal;line-height:1.25;">${escapeHtml(title)}</h1>
                <p style="margin:0;color:#786858;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">${isGeneral ? "A customer has sent a message. Their details are below." : "A customer is interested in placing an order. Their details are below."}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 24px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #eee6d9;border-radius:8px;">
                  ${rows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background-color:#f8f3eb;border-top:1px solid #eee6d9;color:#786858;font-family:Arial,sans-serif;font-size:12px;line-height:1.6;">
                Sent from the.chocora.co website. Reply to this email to contact the customer.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (body.website) return Response.json({ ok: true });

  const formType = body.formType === "general" ? "general" : "order";
  const d = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    interest: clean(body.interest, 160),
    qty: clean(body.qty, 80),
    city: clean(body.city, 80),
    occasion: clean(body.occasion, 80),
    date: clean(body.date, 20),
    note: clean(body.note, 2000),
  };

  const invalid = formType === "general"
    ? !d.name || !d.phone || !d.interest || !d.note || !/^\S+@\S+\.\S+$/.test(d.email)
    : !d.name || !d.company || !d.qty || !/^\S+@\S+\.\S+$/.test(d.email);
  if (invalid) {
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

  const text = formType === "general"
    ? [
        "New general website enquiry",
        "",
        `Name: ${d.name}`,
        `Mobile: ${d.phone}`,
        `Email: ${d.email}`,
        `Preference / Interest: ${d.interest}`,
        `Message: ${d.note}`,
      ].join("\n")
    : [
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
      from: `"https://thechocoraco.vercel.app  website" <${SMTP_USER}>`,
      to: ENQUIRY_TO || SMTP_USER,
      replyTo: d.email,
      subject: formType === "general" ? `Website Enquiry – ${d.name}` : `Bulk Quote Request – ${d.company}`,
      text,
      html: emailHtml(formType, d),
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return Response.json({ ok: false, error: "Could not send email" }, { status: 502 });
  }
}
