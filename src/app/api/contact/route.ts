import { NextResponse } from "next/server";

async function sendWithSendGrid({ name, email, message }) {
  const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
  const TO_EMAIL = process.env.CONTACT_TO_EMAIL; // set in env
  const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "noreply@yourdomain.com";

  if (!SENDGRID_API_KEY || !TO_EMAIL) {
    return { sent: false, reason: "provider_not_configured" };
  }

  const body = {
    personalizations: [
      {
        to: [{ email: TO_EMAIL }],
        subject: `Nouveau message de contact de ${name || email}`,
      },
    ],
    from: { email: FROM_EMAIL },
    content: [
      {
        type: "text/plain",
        value: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      },
    ],
  };

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    return { sent: false, reason: text };
  }

  return { sent: true };
}

export async function POST(request) {
  const contentType = request.headers.get("content-type") || "";
  let data = {};

  if (contentType.includes("application/json")) {
    data = await request.json();
  } else {
    const form = await request.formData();
    data = {
      name: form.get("name")?.toString() || "",
      email: form.get("email")?.toString() || "",
      message: form.get("message")?.toString() || "",
    };
  }

  const { name, email, message } = data;

  if (!email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Try to send via SendGrid if configured
  try {
    const result = await sendWithSendGrid({ name, email, message });

    if (result.sent) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // If provider not configured, accept the submission but do not send
    if (result.reason === "provider_not_configured") {
      // Optionally persist the message to a database or log
      console.log("Contact received (not sent):", { name, email, message });
      return NextResponse.json({ ok: true, notice: "received_not_sent" }, { status: 202 });
    }

    console.error("SendGrid error:", result.reason);
    return NextResponse.json({ error: "failed_to_send" }, { status: 502 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
