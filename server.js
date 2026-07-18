import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Enable CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Initialize Supabase admin client for secure server-side operations
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
let supabase = null;

if (supabaseUrl && supabaseServiceKey) {
  supabase = createClient(supabaseUrl, supabaseServiceKey);
}

// Payment STK Push Proxy Endpoint
app.post('/api/payments/stk-push', async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const phone_number = req.body.phone_number || req.body.phoneNumber;
  const amount = req.body.amount;
  const external_reference = req.body.external_reference || req.body.listingId;

  const username = process.env.PAYHERO_API_USERNAME;
  const password = process.env.PAYHERO_API_PASSWORD;
  const channelId = process.env.PAYHERO_CHANNEL_ID || '8703';

  if (!username || !password) {
    console.error('[STK Proxy Error] PayHero API credentials are not configured.');
    return res.status(500).json({ success: false, message: 'PayHero credentials missing on the server.' });
  }

  // Validate amount
  if (amount === undefined || amount === null || Number(amount) <= 0) {
    return res.status(400).json({ success: false, message: 'Invalid payment amount' });
  }

  // Normalise Safaricom phone format
  let cleanPhone = (phone_number || '').toString().trim().replace(/\s+/g, '');
  if (cleanPhone.startsWith('0')) {
    cleanPhone = '254' + cleanPhone.substring(1);
  } else if (cleanPhone.startsWith('+')) {
    cleanPhone = cleanPhone.substring(1);
  }

  if (!cleanPhone.match(/^254\d{9}$/)) {
    return res.status(400).json({ success: false, message: 'Invalid Safaricom phone format' });
  }

  const payheroAuthHeader = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
  const callbackUrl = `${process.env.APP_URL || 'http://localhost:3000'}/api/wallet/webhook?token=${process.env.PAYHERO_WEBHOOK_TOKEN}`;

  console.log(`[PayHero API Proxy] Dispatching STK push to ${cleanPhone} for ref: ${external_reference}`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

  try {
    const response = await fetch('https://backend.payhero.co.ke/api/v2/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': payheroAuthHeader
      },
      body: JSON.stringify({
        amount: Number(amount),
        phone_number: cleanPhone,
        channel_id: Number(channelId),
        provider: 'm-pesa',
        external_reference: external_reference,
        callback_url: callbackUrl
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    const data = await response.json();
    if (!response.ok) {
      console.error('[PayHero API Error]:', data);
      return res.status(response.status).json(data);
    }

    console.log('[PayHero STK Trigger Success]:', data);
    return res.json({
      success: true,
      status: 'Success',
      CheckoutRequestID: data.CheckoutRequestID || data.checkout_request_id || 'chk_mocked_id_12345',
      ResponseCode: '0'
    });
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      console.error('[PayHero Proxy Timeout]: Upstream API request timed out.');
      return res.status(504).json({ success: false, message: 'Gateway Timeout' });
    }
    console.error('[STK Push Proxy Exception]:', err);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PayHero Payment Webhook callback endpoint
app.post('/api/wallet/webhook', async (req, res) => {
  console.log('[PayHero Webhook Received]:', req.body);

  const token = req.query.token;
  const webhookToken = process.env.PAYHERO_WEBHOOK_TOKEN;
  if (!webhookToken || token !== webhookToken) {
    console.error('[Webhook Error] Invalid or missing security token.');
    return res.status(401).json({ success: false, message: 'Forbidden' });
  }

  const payload = req.body;
  const { ResponseCode, Status, CheckoutRequestID, Amount, ExternalReference, PhoneNumber, MpesaReceiptNumber } = payload;

  if (ResponseCode === undefined && Status === undefined) {
    return res.status(400).json({ success: false, message: 'Malformed webhook JSON payload' });
  }

  const isSuccess = (Status === 'Success' || ResponseCode === '0' || ResponseCode === 0);

  if (isSuccess && supabase && ExternalReference) {
    try {
      console.log(`[Webhook Success] Activating listing/settling ref: ${ExternalReference}`);

      if (ExternalReference.startsWith('settle-')) {
        const farmerId = ExternalReference.replace('settle-', '');
        const { error } = await supabase
          .from('profiles')
          .update({ balance: 0 })
          .eq('id', farmerId);

        if (error) throw error;
        console.log(`[Webhook Success] Settled farmer balance for farmer: ${farmerId}`);
      } else {
        const phone = PhoneNumber || payload.phone_number || '254700000000';
        const amt = Amount || payload.amount || 0;
        const receipt = MpesaReceiptNumber || CheckoutRequestID || ('MOCK_' + Date.now());

        // Upsert to listing_payments table
        const { error: paymentErr } = await supabase
          .from('listing_payments')
          .upsert({
            listing_id: ExternalReference,
            phone_number: phone,
            amount: Number(amt),
            mpesa_receipt: receipt,
            status: 'success'
          }, { onConflict: 'mpesa_receipt' });

        if (paymentErr) throw paymentErr;

        // Update listing status
        const { error: listingErr } = await supabase
          .from('listings')
          .update({ status: 'active' })
          .eq('id', ExternalReference);

        if (listingErr) throw listingErr;
        console.log(`[Webhook Success] Listing activated: ${ExternalReference}`);
      }

      return res.status(200).json({
        success: true,
        message: 'Webhook processed successfully, commission cleared/listing activated'
      });
    } catch (dbErr) {
      console.error('[Webhook DB Sync Error]:', dbErr);
      return res.status(500).json({ success: false, message: 'Database update failed', error: dbErr.message });
    }
  } else if (!isSuccess) {
    console.log('[Webhook Payment Failed]:', payload);
    return res.status(200).json({
      success: false,
      message: 'Payment failed, transaction not updated'
    });
  }

  return res.sendStatus(200);
});

// Serve Vite React built assets in production
app.use(express.static(path.join(__dirname, 'dist')));

// Fallback all SPA routes to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
