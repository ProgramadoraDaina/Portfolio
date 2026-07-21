import { Resend } from "resend";
import ContactEmail from "@/app/emails/ContactEmail";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { nombre, email, mensaje } = await req.json();

    const data = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL!],
      subject: `Nuevo mensaje de ${nombre}`,
      react: ContactEmail({
        nombre,
        email,
        mensaje,
      }),
    });
    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Error enviando email",
      },
      {
        status: 500,
      }
    );
  }
}