"use server";
// "use server" means this code runs on the server, never in the visitor's browser.
// That keeps the mailbox password secret.

import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";

// Sends the contact form to our own mailbox. Gives back true if it worked.
export async function sendContactEmail(form: FormData): Promise<boolean> {
  // Read one field as text, without spaces around it and not endlessly long.
  const read = (field: string, maxLength: number) => String(form.get(field) ?? "").trim().slice(0, maxLength);

  // People can't see this field, but spam robots fill it in. Ignore those.
  if (read("website", 100)) return true;

  const name = read("name", 100);
  const email = read("email", 200);
  const company = read("company", 100);
  const message = read("message", 5000);

  // Check again on the server, because the checks in the browser can be skipped.
  if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return false;

  const password = process.env.CONTACT_EMAIL_PASSWORD;
  if (!password) {
    console.error("Contact form: CONTACT_EMAIL_PASSWORD is empty in .env.local");
    return false;
  }

  // Zone hosts the sensowell.com mailboxes, so we send through their mail server.
  const mailbox = siteConfig.contactEmail;
  const mailer = nodemailer.createTransport({
    host: "smtp.zone.eu",
    port: 465,
    secure: true,
    auth: { user: mailbox, pass: password },
    connectionTimeout: 10_000,
  });

  try {
    await mailer.sendMail({
      from: { name: "Sensowell website", address: mailbox },
      to: mailbox,
      // Pressing "Reply" in the mailbox answers the visitor.
      replyTo: { name, address: email },
      subject: `Contact form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\n\n${message}`,
    });
    return true;
  } catch (error) {
    console.error("Contact form: the email could not be sent.", error);
    return false;
  }
}
