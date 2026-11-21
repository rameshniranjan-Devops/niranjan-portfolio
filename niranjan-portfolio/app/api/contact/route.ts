//import {NextResponse} from 'next/server';import {Resend} from 'resend';export const runtime='nodejs';export async function POST(request:Request){try{const body=await request.json();const {name,email,message}=body??{};if(typeof name!=='string'||typeof email!=='string'||typeof message!=='string'||!name.trim()||name.length>100||!/^\S+@\S+\.\S+$/.test(email)||email.length>200||!message.trim()||message.length>4000)return NextResponse.json({message:'Please provide a valid name, email and message.'},{status:400});if(!process.env.RESEND_API_KEY||!process.env.CONTACT_TO_EMAIL)return NextResponse.json({message:'Email is not configured yet. Please contact the site owner through LinkedIn.'},{status:503});const resend=new Resend(process.env.RESEND_API_KEY);const safe=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));const {error}=await resend.emails.send({from:process.env.CONTACT_FROM_EMAIL||'Portfolio <onboarding@resend.dev>',to:process.env.CONTACT_TO_EMAIL,replyTo:email,subject:'Portfolio inquiry from '+name.replace(/[\r\n]/g,' '),html:`<h2>Portfolio inquiry</h2><p><b>Name:</b> ${safe(name)}</p><p><b>Email:</b> ${safe(email)}</p><p>${safe(message).replace(/\n/g,'<br>')}</p>`});if(error)return NextResponse.json({message:'Could not send message. Please try again later.'},{status:502});return NextResponse.json({message:'Message sent successfully.'})}catch{return NextResponse.json({message:'Invalid request.'},{status:400})}}

import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim() ||
      name.length > 100 ||
      email.length > 254 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "Invalid contact form details." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio Contact: ${name.replace(/[\r\n]/g, " ")}`,
      text: `Name: ${name}
Email: ${email}

Message:
${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Unable to send the message." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}