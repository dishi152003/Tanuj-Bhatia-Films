import { NextResponse } from "next/server";

interface InquiryPayload {
  name?: string;
  email?: string;
  format?: string;
  timeline?: string;
  scale?: string;
  message?: string;
  subject?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and project note." },
        { status: 400 }
      );
    }

    // Forward to standalone backend API (SQLite storage + optional email) when BACKEND_URL is set
    const backendUrl = process.env.BACKEND_URL?.replace(/\/$/, "");
    if (backendUrl) {
      try {
        const backendRes = await fetch(`${backendUrl}/api/inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            format: body.format,
            timeline: body.timeline,
            scale: body.scale,
            subject: body.subject,
            message,
          }),
        });
        const data = (await backendRes.json()) as {
          ok?: boolean;
          id?: number;
          stored?: boolean;
          delivered?: boolean;
          reason?: string;
          error?: string;
        };

        return NextResponse.json(data, { status: backendRes.status });
      } catch {
        // Fall through to direct Resend / mailto fallback if backend is offline
      }
    }

    const to = "productioncontact@tanujbhatiafilms.com";
    const subjectLine = body.subject || `New ${body.format || "Project"} Inquiry — ${name}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      body.format ? `Format: ${body.format}` : null,
      body.timeline ? `Timeline: ${body.timeline}` : null,
      body.scale ? `Production Scale: ${body.scale}` : null,
      "",
      "Project Brief:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    // Send live email automatically when RESEND_API_KEY is configured in environment
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const from =
        process.env.INQUIRY_FROM_EMAIL || "TBF Website <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: subjectLine,
          text,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, delivered: false, reason: "email_provider_error" },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, delivered: true });
    }

    // No email provider configured yet — return explicit fallback so client opens pre-filled mailto
    return NextResponse.json({ ok: true, delivered: false, reason: "no_provider" });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
