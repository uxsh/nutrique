'use server';

import { supabase, supabaseAdmin } from '@/lib/supabase';
import { cookies } from 'next/headers';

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

    // 2. Send Welcome Email via Brevo
    if (process.env.BREVO_API_KEY) {
      await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': process.env.BREVO_API_KEY,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Nutrique', email: 'no-reply@nutrique.com' },
          to: [{ email }],
          subject: 'Welcome to the Nutrique Collection',
          htmlContent: `
            <div style="font-family: serif; color: #F5F5F5; background-color: #050505; padding: 40px; text-align: center;">
              <h1 style="color: #D4AF37; font-size: 32px;">Welcome to NUTRIQUE</h1>
              <p style="font-size: 18px; margin-top: 20px;">Thank you for joining our elite community of connoisseurs.</p>
              <p style="color: #A0A0A0;">You will now be the first to receive updates on our rarest harvests and exclusive offers.</p>
              <div style="margin-top: 40px; border-top: 1px solid #D4AF37; opacity: 0.2; padding-top: 20px;">
                <p style="font-size: 12px; letter-spacing: 2px;">LUXURY • HEALTH • HERITAGE</p>
              </div>
            </div>
          `,
        }),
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

    // 2. Send Notification to Admin via Brevo
    if (process.env.BREVO_API_KEY) {
      await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': process.env.BREVO_API_KEY,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Nutrique System', email: 'no-reply@nutrique.com' },
          to: [{ email: 'nutrique.ops@gmail.com' }],
          subject: `New Inquiry: ${subject || 'General'}`,
          htmlContent: `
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
        }),
      });
    }

    return { success: true, message: 'Your message has been received by our concierge.' };
  } catch (error) {
    console.error('Contact Form Error:', error);
    return { error: 'Failed to send message. Please try again later.' };
  }
}

export async function sendVerificationCode(email: string) {
  if (!email) {
    return { error: 'Email is required.' };
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const client = supabaseAdmin || supabase;

  try {
    // 1. Check if user already exists
    const { data: existingUser, error: checkError } = await client
      .from('profiles')
      .select('email')
      .eq('email', email)
      .maybeSingle();

    if (checkError) {
      console.error('Error checking existing user:', checkError);
    }

    if (existingUser) {
      return { error: 'An account with this email already exists.' };
    }

    const cookieStore = await cookies();
    cookieStore.set('verification_code', code, { maxAge: 60 * 15, httpOnly: true });
    cookieStore.set('verification_email', email, { maxAge: 60 * 15, httpOnly: true });

    if (process.env.BREVO_API_KEY) {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': process.env.BREVO_API_KEY,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Nutrique', email: 'support@nutrique.live' },
          to: [{ email }],
          subject: 'Your Nutrique Verification Code',
          htmlContent: `
            <div style="font-family: serif; color: var(--foreground); background-color: var(--background); padding: 40px; text-align: center;">
              <h1 style="color: var(--brand-gold); font-size: 32px;">Verification Code</h1>
              <p style="font-size: 18px; margin-top: 20px;">Your secure verification code is:</p>
              <h2 style="font-size: 48px; color: var(--brand-gold); letter-spacing: 4px; margin: 20px 0;">${code}</h2>
              <p style="color: var(--gold-dust);">Please enter this code to verify your account. It will expire in 15 minutes.</p>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        console.error('Brevo API Error:', errData);
        throw new Error('Failed to send email via Brevo');
      }
    } else {
      console.warn('BREVO_API_KEY is not set. Simulated sending code:', code);
    }

    return { success: true };
  } catch (error) {
    console.error('Send Verification Error:', error);
    return { error: 'Failed to send verification code.' };
  }
}

export async function verifyCode(email: string, code: string) {
  const cookieStore = await cookies();
  const storedCode = cookieStore.get('verification_code')?.value;
  const storedEmail = cookieStore.get('verification_email')?.value;

  if (storedCode === code && storedEmail === email) {
    cookieStore.delete('verification_code');
    cookieStore.delete('verification_email');
    return { success: true };
  }

  return { error: 'Invalid or expired verification code.' };
}
