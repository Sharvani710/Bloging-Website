import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const hasEmailConfig = Boolean(env.EMAIL_HOST && env.EMAIL_USER && env.EMAIL_PASS);

export async function sendMail(to: string, subject: string, html: string) {
  if (!hasEmailConfig) {
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: Number(env.EMAIL_PORT),
    secure: Number(env.EMAIL_PORT) === 465,
    auth: {
      user: env.EMAIL_USER,
      pass: env.EMAIL_PASS,
    },
  });

  return transporter.sendMail({
    from: env.EMAIL_USER,
    to,
    subject,
    html,
  });
}