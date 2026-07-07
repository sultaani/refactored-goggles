import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message, department } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // ── TODO: Plug in Resend / Nodemailer / SMTP here ──
    // Example with Resend:
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "no-reply@kgmist.kg.gov.ng",
    //     to: "info@kgmist.kg.gov.ng",
    //     subject: `[Contact Form] ${subject}`,
    //     html: `<p>From: ${name} (${email})</p><p>Dept: ${department}</p><p>${message}</p>`
    //   });

    console.log("[Contact Form Submission]", { name, email, subject, department, message });

    return NextResponse.json({ success: true, message: "Message received" });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
