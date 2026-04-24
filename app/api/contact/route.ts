import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    // Basic validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to Shanil
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "muhammedshanilck1111@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; background: #0a0a1e; color: #f0f4ff; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #5b8cff, #7fd6ff); padding: 2px;">
            <div style="background: #0a0a1e; border-radius: 14px; padding: 36px 32px;">
              <h2 style="margin: 0 0 8px; font-size: 22px; background: linear-gradient(135deg, #5b8cff, #7fd6ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                New Portfolio Message
              </h2>
              <p style="margin: 0 0 28px; color: #8892a4; font-size: 13px;">You have a new message from your portfolio contact form.</p>

              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892a4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; width: 80px;">From</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 15px; font-weight: 600;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892a4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 15px;"><a href="mailto:${email}" style="color: #5b8cff;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); color: #8892a4; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Subject</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 15px;">${subject}</td>
                </tr>
              </table>

              <div style="margin-top: 28px;">
                <p style="font-size: 12px; color: #8892a4; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Message</p>
                <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 20px; font-size: 15px; line-height: 1.7; color: #c8d4e8;">
                  ${message.replace(/\n/g, "<br>")}
                </div>
              </div>

              <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.06);">
                <a href="mailto:${email}?subject=Re: ${subject}" style="display: inline-block; background: linear-gradient(135deg, #5b8cff, #7fd6ff); color: white; text-decoration: none; padding: 12px 28px; border-radius: 9999px; font-size: 14px; font-weight: 600;">
                  Reply to ${name}
                </a>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Muhammed Shanil CK" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Got your message, ${name}! — Shanil.`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; background: #0a0a1e; color: #f0f4ff; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #5b8cff, #7fd6ff); padding: 2px;">
            <div style="background: #0a0a1e; border-radius: 14px; padding: 36px 32px;">
              <h2 style="margin: 0 0 16px; font-size: 22px; background: linear-gradient(135deg, #5b8cff, #7fd6ff); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
                SHANIL.
              </h2>
              <p style="font-size: 17px; color: #f0f4ff; margin-bottom: 16px;">Hey ${name},</p>
              <p style="font-size: 15px; color: #8892a4; line-height: 1.7; margin-bottom: 16px;">
                Thanks for reaching out! I've received your message and will get back to you within 24 hours.
              </p>
              <p style="font-size: 15px; color: #8892a4; line-height: 1.7; margin-bottom: 32px;">
                Looking forward to connecting with you.
              </p>
              <p style="font-size: 15px; color: #f0f4ff;">— Muhammed Shanil CK</p>
              <p style="font-size: 12px; color: #4a5568; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.06);">
                You're receiving this because you contacted me via my portfolio website.
              </p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
