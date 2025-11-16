import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendPasswordEmail(email: string, username: string, token: string) {
  const link = `${process.env.NEXT_PUBLIC_BASE_URL}/(auth)/set-password/${token}`;
  await transporter.sendMail({
    from: process.env.EMAIL_FROM!,
    to: email,
    subject: 'Set Your FBR Portal Password',
    html: `
      <h1>Welcome, ${username}!</h1>
      <p>Click <a href="${link}">here</a> to set your password.</p>
      <p>This link expires in 24 hours.</p>
    `,
  });
}