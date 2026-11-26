import { NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { delivered: false, error: "Preencha nome, e-mail e mensagem." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const sender = process.env.CONTACT_FROM_EMAIL || "Portfólio MSN <onboarding@resend.dev>";

    if (!resendApiKey) {
      return NextResponse.json(
        {
          delivered: false,
          mode: "mailto",
          recipient,
        },
        { status: 200 }
      );
    }

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `[MSN Portfólio] Nova mensagem de ${name}`,
        text: `Nova mensagem recebida pelo MSN Messenger do Portfólio:\n\nNome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          mode: "mailto",
          recipient,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        delivered: true,
        mode: "resend",
        recipient,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        mode: "mailto",
        recipient: PROFILE.email,
      },
      { status: 200 }
    );
  }
}
