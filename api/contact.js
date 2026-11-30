import nodemailer from "nodemailer";

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const { name, email, phone, service, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please provide your name, email address, and project details.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_EMAIL_RECEIVER || "madtechsolutions.in@gmail.com";

  if (!smtpUser || !smtpPass) {
    return res.status(503).json({
      success: false,
      fallback: true,
      message: "SMTP credentials not configured.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subjectService = service ? ` (${service})` : "";
    await transporter.sendMail({
      from: `"MadTech Website" <${smtpUser}>`,
      to: receiver,
      replyTo: email,
      subject: `New Project Enquiry from ${name}${subjectService}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone/WhatsApp: ${phone || "Not provided"}`,
        `Service: ${service || "General"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;color:#051329;">
          <h2 style="margin:0 0 12px;color:#051329;">New Project Enquiry</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
            <tr><td style="padding:6px 0;font-weight:600;width:140px;">Name</td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:6px 0;font-weight:600;">Email</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding:6px 0;font-weight:600;">Phone / WhatsApp</td><td>${escapeHtml(phone || "Not provided")}</td></tr>
            <tr><td style="padding:6px 0;font-weight:600;">Service</td><td>${escapeHtml(service || "General")}</td></tr>
          </table>
          <div style="padding:14px;background:#eceff4;border-radius:10px;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been sent to MadTech Solutions.",
    });
  } catch (err) {
    console.error("[api/contact] Mail send failed:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to send email.",
    });
  }
}
