/**
 * Nutrique Cloudflare Worker
 * Handles Razorpay Order Creation and Webhook Verification
 */

export interface Env {
  RAZORPAY_KEY_ID: string;
  RAZORPAY_KEY_SECRET: string;
  RAZORPAY_WEBHOOK_SECRET: string;
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // CORS Headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      if (url.pathname === '/create-order' && request.method === 'POST') {
        const { amount, customer, items } = await request.json() as { 
          amount: number, 
          customer: { id?: string, email: string, name: string },
          items: any[]
        };
        
        // Call Razorpay API to create order
        const auth = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
        const razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: amount,
            currency: 'INR',
            receipt: `receipt_${Math.random().toString(36).substring(7)}`,
          }),
        });

        const orderData = await razorpayResponse.json() as { id: string };

        // Save order to Supabase immediately as 'pending'
        await fetch(`${env.SUPABASE_URL}/rest/v1/orders`, {
          method: 'POST',
          headers: {
            'apikey': env.SUPABASE_SERVICE_ROLE_KEY,
            'Authorization': `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal',
          },
          body: JSON.stringify({
            user_id: customer.id || null,
            customer_email: customer.email,
            customer_name: customer.name,
            amount_paise: amount,
            razorpay_order_id: orderData.id,
            status: 'pending',
            items: items,
          }),
        });

        return new Response(JSON.stringify(orderData), { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        });
      }

      if (url.pathname === '/webhook-handler' && request.method === 'POST') {
        const signature = request.headers.get('x-razorpay-signature');
        const body = await request.text();

        // Verify Signature (Simple HMAC check)
        // Note: SubtleCrypto is needed for secure verification in Workers
        const isValid = await verifySignature(body, signature || '', env.RAZORPAY_WEBHOOK_SECRET);

        if (!isValid) {
          return new Response('Invalid signature', { status: 400 });
        }

        const payload = JSON.parse(body);
        const { event, payload: { payment } } = payload;

        if (event === 'payment.captured') {
          const orderId = payment.entity.order_id;
          const paymentId = payment.entity.id;

          // Update Supabase using Service Role Key
          await fetch(`${env.SUPABASE_URL}/rest/v1/orders?razorpay_order_id=eq.${orderId}`, {
            method: 'PATCH',
            headers: {
              'apikey': env.SUPABASE_SERVICE_ROLE_KEY,
              'Authorization': `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
              'Content-Type': 'application/json',
              'Prefer': 'return=minimal',
            },
            body: JSON.stringify({
              status: 'paid',
              razorpay_payment_id: paymentId,
            }),
          });
        }

        return new Response('OK', { headers: corsHeaders });
      }

      return new Response('Not Found', { status: 404 });
    } catch (error: any) {
      return new Response(JSON.stringify({ error: error.message }), { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  },
};

async function verifySignature(body: string, signature: string, secret: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  
  const sigHex = signature;
  const sigBytes = new Uint8Array(sigHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
  
  return await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes,
    encoder.encode(body)
  );
}
