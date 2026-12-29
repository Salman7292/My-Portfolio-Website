import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: parsed.error.issues[0]?.message || "Invalid form submission.",
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.botcheck && parsed.data.botcheck.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you for your message." });
    }

    const accessKey =
      process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Contact form service is not yet configured with a Web3Forms access key. Please reach out directly via salmanuom04@gmail.com.",
        },
        { status: 503 }
      );
    }

    const web3Response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: parsed.data.name,
        email: parsed.data.email,
        subject: `[Portfolio Inquiry] ${parsed.data.subject}`,
        message: parsed.data.message,
        from_name: "Muhammad Salman Portfolio",
      }),
    });

    const result = (await web3Response.json()) as { success?: boolean; message?: string };

    if (!web3Response.ok || !result.success) {
      return NextResponse.json(
        {
          ok: false,
          message: result.message || "Failed to deliver message via Web3Forms.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your message has been delivered successfully.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unexpected error processing your request." },
      { status: 500 }
    );
  }
}
