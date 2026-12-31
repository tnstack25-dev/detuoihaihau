import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  const { to, subject, text, html } = await request.json();

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"detuoihaihau.com" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
    });
    return NextResponse.json({ message: 'Gửi email thành công', status: 200 }, { status: 200 });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ message: 'Có lỗi xảy ra khi gửi email', status: 500 }, { status: 500 });
  }
}
