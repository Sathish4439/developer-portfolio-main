import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  role?: string;
  projectType?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const role = body.role?.trim() || "Not specified";
    const projectType = body.projectType?.trim() || "Not specified";
    const subject = body.subject?.trim() || `New Inquiry from ${name}`;
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }

    const gmailUser = (process.env.GMAIL_USER || process.env.EMAIL_ADDRESS || "sathishg.dev@gmail.com").trim();
    const gmailPassRaw = process.env.GMAIL_APP_PASSWORD || process.env.GMAIL_PASSKEY || "";
    const gmailPass = gmailPassRaw.replace(/\s+/g, "");
    const toEmail = (process.env.CONTACT_TO_EMAIL || gmailUser || "sathishg.dev@gmail.com").trim();

    // 1. Primary Server Transport: Gmail SMTP via App Password
    if (gmailUser && gmailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: gmailUser,
            pass: gmailPass,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact (${name.replace(/"/g, "")})" <${gmailUser}>`,
          to: toEmail,
          replyTo: email,
          subject: `[Portfolio Contact] ${subject}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Role: ${role}`,
            `Project Type: ${projectType}`,
            `Subject: ${subject}`,
            "",
            "Message:",
            message,
          ].join("\n"),
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b; max-width: 600px;">
              <h2 style="margin: 0 0 12px; color: #111827;">New Portfolio Contact Inquiry</h2>
              <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
                <tr><td style="padding: 6px 8px; font-weight: bold; width: 130px;">Name:</td><td style="padding: 6px 8px;">${escapeHtml(name)}</td></tr>
                <tr><td style="padding: 6px 8px; font-weight: bold;">Email:</td><td style="padding: 6px 8px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
                <tr><td style="padding: 6px 8px; font-weight: bold;">Role:</td><td style="padding: 6px 8px;">${escapeHtml(role)}</td></tr>
                <tr><td style="padding: 6px 8px; font-weight: bold;">Project Type:</td><td style="padding: 6px 8px;">${escapeHtml(projectType)}</td></tr>
                <tr><td style="padding: 6px 8px; font-weight: bold;">Subject:</td><td style="padding: 6px 8px;">${escapeHtml(subject)}</td></tr>
              </table>
              <div style="background: #f4f4f5; padding: 12px 14px; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</div>
            </div>
          `,
        });

        return NextResponse.json({ success: true, provider: "GmailSMTP" });
      } catch (smtpErr) {
        console.error("Gmail SMTP send error:", smtpErr);
      }
    }

    // 2. Optional Dedicated Resend Transport (set CONTACT_RESEND_API_KEY + CONTACT_FROM_EMAIL)
    const resendApiKey = process.env.CONTACT_RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
    if (resendApiKey) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email,
            subject: `[Portfolio Contact] ${subject}`,
            text: `Name: ${name}\nEmail: ${email}\nRole: ${role}\nProject Type: ${projectType}\n\n${message}`,
          }),
        });

        if (resendRes.ok) {
          return NextResponse.json({ success: true, provider: "Resend" });
        }
      } catch {
        // Proceed to fallbacks
      }
    }

    // 3. FormSubmit Fallback (requires Origin/Referer headers + activated target email)
    try {
      const origin = request.headers.get("origin") || "https://www.sathishdev.in";
      const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/contact`,
        },
        body: JSON.stringify({
          _subject: `[Portfolio Contact] ${subject}`,
          _template: "table",
          _replyto: email,
          Name: name,
          Email: email,
          Role: role,
          ProjectType: projectType,
          Subject: subject,
          Message: message,
        }),
      });

      const formSubmitData = (await formSubmitRes.json().catch(() => ({}))) as {
        success?: boolean | string;
      };

      if (
        formSubmitRes.ok &&
        (formSubmitData.success === true || formSubmitData.success === "true")
      ) {
        return NextResponse.json({ success: true, provider: "FormSubmit" });
      }
    } catch {
      // Proceed to next fallback
    }

    // 4. Web3Forms Fallback (verify JSON success flag)
    try {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "08b53051-9bf6-4fb4-814d-91b7e4ef4ed7",
          subject: `[Portfolio Inquiry] ${subject}`,
          from_name: name,
          email,
          name,
          role,
          projectType,
          message: `Role: ${role}\nProject Type: ${projectType}\nMessage:\n${message}`,
          to_email: toEmail,
        }),
      });

      const web3Data = (await web3Res.json().catch(() => ({}))) as { success?: boolean };
      if (web3Res.ok && web3Data.success === true) {
        return NextResponse.json({ success: true, provider: "Web3Forms" });
      }
    } catch {
      // Ignore and return error below
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to send email. Please email sathishg.dev@gmail.com directly.",
      },
      { status: 502 }
    );
  } catch (err: unknown) {
    const error = err as Error;
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
