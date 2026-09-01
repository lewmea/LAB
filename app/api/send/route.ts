import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType, name, email, message, suite, date, notes } = body;

    const smtpUser = process.env.IONOS_SMTP_USER || "info@lifesabeachtanning.co.uk";
    const smtpPassword = process.env.IONOS_SMTP_PASSWORD;

    if (!smtpPassword) {
      console.error("IONOS_SMTP_PASSWORD environment variable is not set.");
      return NextResponse.json(
        { error: "Email configuration error. Please contact the administrator." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.ionos.co.uk",
      port: 465,
      secure: true, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    let subject = "";
    let htmlContent = "";

    if (formType === "reservation" || suite) {
      const formattedDate = date ? new Date(date).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" }) : "N/A";
      subject = `✦ New Suite Reservation - ${name}`;
      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e8e1da; background-color: #faf6f0; color: #3d2b1f;">
          <h2 style="font-size: 20px; font-weight: 300; border-bottom: 2px solid #b48b78; padding-bottom: 15px; margin-bottom: 25px; text-transform: uppercase; letter-spacing: 0.1em; color: #3d2b1f;">
            New Suite Reservation
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; width: 180px; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Name:</td>
              <td style="padding: 12px 0; font-size: 15px;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Email:</td>
              <td style="padding: 12px 0; font-size: 15px;"><a href="mailto:${email}" style="color: #3d2b1f; text-decoration: underline;">${email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Sunbed Suite:</td>
              <td style="padding: 12px 0; font-size: 15px; text-transform: capitalize;">${suite}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Preferred Date & Time:</td>
              <td style="padding: 12px 0; font-size: 15px;">${formattedDate}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; vertical-align: top; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Special Requests:</td>
              <td style="padding: 12px 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap; font-style: italic;">${notes || "None"}</td>
            </tr>
          </table>
          <div style="margin-top: 40px; font-size: 11px; text-align: center; color: #8a7a6e; border-top: 1px solid #e8e1da; padding-top: 20px;">
            Submitted from Life's a Beach booking form.
          </div>
        </div>
      `;
    } else {
      subject = `✉ New Contact Message - ${name}`;
      htmlContent = `
        <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e8e1da; background-color: #faf6f0; color: #3d2b1f;">
          <h2 style="font-size: 20px; font-weight: 300; border-bottom: 2px solid #b48b78; padding-bottom: 15px; margin-bottom: 25px; text-transform: uppercase; letter-spacing: 0.1em; color: #3d2b1f;">
            New Contact Message
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; width: 150px; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Name:</td>
              <td style="padding: 12px 0; font-size: 15px;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e8e1da;">
              <td style="padding: 12px 0; font-weight: bold; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Email:</td>
              <td style="padding: 12px 0; font-size: 15px;"><a href="mailto:${email}" style="color: #3d2b1f; text-decoration: underline;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-weight: bold; vertical-align: top; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; color: #b48b78;">Message:</td>
              <td style="padding: 12px 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
          <div style="margin-top: 40px; font-size: 11px; text-align: center; color: #8a7a6e; border-top: 1px solid #e8e1da; padding-top: 20px;">
            Submitted from Life's a Beach contact form.
          </div>
        </div>
      `;
    }

    const mailOptions = {
      from: `"Life's a Beach Tanning" <${smtpUser}>`,
      to: process.env.NOTIFICATION_EMAIL || process.env.IONOS_SMTP_USER || "info@lifesabeachtanning.co.uk",
      replyTo: email,
      subject: subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send email." },
      { status: 500 }
    );
  }
}
