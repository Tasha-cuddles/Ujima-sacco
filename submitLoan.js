import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, phone, occupation, amount } = req.body;

  const loanAmount = Number(amount);

  let status = "";

  if (loanAmount <= 15000 && occupation.toLowerCase() === "informal") {
    status = "APPROVED";

    await resend.emails.send({
      from: "SACCO <onboarding@resend.dev>",
      to: email,
      subject: "Loan Approved",
      html: `<p>Hello ${name}, your loan has been approved.</p>`
    });

  } else {
    status = "PENDING REVIEW";

    await resend.emails.send({
      from: "SACCO <onboarding@resend.dev>",
      to: "natasha.akinyi13@gmail.com",
      subject: "Loan Requires Review",
      html: `<p>${name} applied for ${loanAmount}</p>`
    });

    await resend.emails.send({
      from: "SACCO <onboarding@resend.dev>",
      to: email,
      subject: "Loan Pending Review",
      html: `<p>Your loan is under review.</p>`
    });
  }

  return res.status(200).json({ status });
}