import nodemailer from "nodemailer";

export const handleContactSubmission = async (req, res, next) => {
  try {
    const { name, email, message, service, phone } = req.body;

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

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"MadTech Website" <${smtpUser}>`,
        to: receiver,
        replyTo: email,
        subject: `New Project Enquiry from ${name}${service ? ` (${service})` : ""}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nService: ${service || "General"}\n\n${message}`,
      });
    } else {
      console.log("[MadTech New Inquiry Received - SMTP not configured]:", {
        name,
        email,
        phone: phone || "Not provided",
        service: service || "General inquiry",
        message,
        receivedAt: new Date().toISOString(),
      });
    }

    return res.status(200).json({
      success: true,
      message: "Thank you for reaching out! We will review your project and send your free demo within 48 hours.",
      data: {
        name,
        email,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};
