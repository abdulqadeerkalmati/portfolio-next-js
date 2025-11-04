import { NextResponse } from 'next/server';
import { dbHelpers } from '@/lib/db';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Save to database
    dbHelpers.createMessage({ name, email, subject, message });

    // Get SMTP settings
    const settings = dbHelpers.getSettings();

    // Send email if SMTP is configured
    if (settings?.smtp_host && settings?.smtp_user && settings?.smtp_password) {
      try {
        const transporter = nodemailer.createTransport({
          host: settings.smtp_host,
          port: settings.smtp_port || 587,
          secure: settings.smtp_port === 465,
          auth: {
            user: settings.smtp_user,
            pass: settings.smtp_password,
          },
        });

        await transporter.sendMail({
          from: `"${settings.smtp_from_name || 'Portfolio Contact'}" <${settings.smtp_from_email || settings.smtp_user}>`,
          to: settings.smtp_user,
          subject: `Portfolio Contact: ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Continue even if email fails - message is saved in DB
      }
    }

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}

