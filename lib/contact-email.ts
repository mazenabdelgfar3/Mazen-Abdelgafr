import "server-only";

import nodemailer from "nodemailer";

export type ContactEmailData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  startTime: string;
  details: string;
};

export type GmailConfig = {
  username: string;
  appPassword: string;
  recipient: string;
};

export async function sendContactEmail(
  data: ContactEmailData,
  config: GmailConfig,
) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: config.username,
      pass: config.appPassword,
    },
  });

  const timestamp = new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Cairo",
  }).format(new Date());

  await transporter.sendMail({
    from: config.username,
    to: config.recipient,
    replyTo: data.email,
    subject: "طلب مشروع جديد من نموذج التواصل",
    text: [
      "طلب مشروع جديد",
      "",
      `الاسم: ${data.name}`,
      `البريد الإلكتروني: ${data.email}`,
      `رقم الهاتف / واتساب: ${data.phone}`,
      `نوع المشروع: ${data.projectType}`,
      `موعد البدء: ${data.startTime}`,
      `وقت الإرسال: ${timestamp} (القاهرة)`,
      "",
      "تفاصيل المشروع:",
      data.details,
    ].join("\n"),
  });
}
