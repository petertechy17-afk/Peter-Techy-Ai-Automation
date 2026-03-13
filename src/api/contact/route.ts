import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validation';
import { transporter, mailOptions } from '@/lib/email';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate request body
    const validatedData = contactFormSchema.parse(body);

    const emailHtml = `
      <h2>New Lead from Portfolio</h2>
      <p><strong>Name:</strong> ${validatedData.name}</p>
      <p><strong>Email:</strong> ${validatedData.email}</p>
      <p><strong>Company:</strong> ${validatedData.company || 'N/A'}</p>
      <p><strong>Service:</strong> ${validatedData.service}</p>
      <p><strong>Budget:</strong> ${validatedData.budget}</p>
      <p><strong>Message:</strong></p>
      <p>${validatedData.message}</p>
    `;

    const clientHtml = `
      <h2>Thanks for contacting Peter Techy Automation</h2>
      <p>Hi ${validatedData.name},</p>
      <p>We have received your inquiry regarding ${validatedData.service}. Our team will review your application and respond within 24 hours.</p>
      <br/>
      <p>Best regards,</p>
      <p><strong>Peter Techy Automation Team</strong></p>
    `;

    // Send email to admin
    await transporter.sendMail({
      ...mailOptions,
      subject: `New Lead: ${validatedData.name} - ${validatedData.service}`,
      html: emailHtml,
    });

    // Send confirmation to client
    await transporter.sendMail({
      ...mailOptions,
      to: validatedData.email,
      subject: 'We received your inquiry - Peter Techy Automation',
      html: clientHtml,
    });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: 'Invalid form data', errors: error.flatten().fieldErrors }, { status: 400 });
    }
    
    // Fallback error, ignoring actual SMTP failures for demo environments if not setup
    console.error('Email Error:', error);
    return NextResponse.json(
      { message: 'Error forwarding email, but request logged. Please make sure SMTP ENV variables are set if in production.', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
