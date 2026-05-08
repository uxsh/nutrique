'use server';

import { supabase } from '@/lib/supabase';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function subscribeToNewsletter(formData: FormData) {
  const email = formData.get('email') as string;

  if (!email) {
    return { error: 'Email is required.' };
  }

  try {
    // 1. Store in Supabase
    const { error: dbError } = await supabase
      .from('newsletter_subscribers')
      .insert([{ email }]);

    if (dbError) {
      // Handle unique constraint (already subscribed)
      if (dbError.code === '23505') {
        return { message: 'You are already subscribed to our collection updates.' };
      }
      throw dbError;
    }

    // 2. Send Welcome Email via Resend
    // Note: This will only work if RESEND_API_KEY is set and domain is verified
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Nutrique <onboarding@resend.dev>',
        to: email,
        subject: 'Welcome to the Nutrique Collection',
        html: `
          <div style="font-family: serif; color: #F5F5F5; background-color: #050505; padding: 40px; text-align: center;">
            <h1 style="color: #D4AF37; font-size: 32px;">Welcome to NUTRIQUE</h1>
            <p style="font-size: 18px; margin-top: 20px;">Thank you for joining our elite community of connoisseurs.</p>
            <p style="color: #A0A0A0;">You will now be the first to receive updates on our rarest harvests and exclusive offers.</p>
            <div style="margin-top: 40px; border-top: 1px solid #D4AF37; opacity: 0.2; padding-top: 20px;">
              <p style="font-size: 12px; letter-spacing: 2px;">LUXURY • HEALTH • HERITAGE</p>
            </div>
          </div>
        `,
      });
    }

    return { success: true, message: 'Thank you for joining our community.' };
  } catch (error) {
    console.error('Newsletter Error:', error);
    return { error: 'Failed to subscribe. Please try again later.' };
  }
}

export async function sendContactMessage(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { error: 'Please fill in all required fields.' };
  }

  try {
    // 1. Store in Supabase
    const { error: dbError } = await supabase
      .from('contact_messages')
      .insert([{ name, email, subject, message }]);

    if (dbError) throw dbError;

    // 2. Send Notification to Admin via Resend
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Nutrique <onboarding@resend.dev>',
        to: 'nutrique.ops@gmail.com',
        subject: `New Inquiry: ${subject || 'General'}`,
        html: `
          <div style="font-family: sans-serif; color: #333; padding: 20px;">
            <h2>New Inquiry from ${name}</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #f4f4f4; padding: 15px; border-radius: 8px;">
              ${message}
            </div>
          </div>
        `,
      });
    }

    return { success: true, message: 'Your message has been received by our concierge.' };
  } catch (error) {
    console.error('Contact Form Error:', error);
    return { error: 'Failed to send message. Please try again later.' };
  }
}
