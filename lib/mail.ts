import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "salimovg532@gmail.com",
    pass: process.env.PASS,
  },
});

export const sendCode = async (email: string, code: string) => {
  await transporter.sendMail({
    subject: "Blog",
    from: "salimovg532@g mail.com",
    to: email,
    html: `
    <h1>Tasdiqlash kodi: <b>${code}</b></h1>
    `,
  });
};