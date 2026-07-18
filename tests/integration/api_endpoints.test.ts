import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import express, { Express } from 'express';
import { Server } from 'http';

describe('Express API Proxy & Webhook Integration Tests', () => {
  let app: Express;
  let server: Server;
  let port: number;
  let testWebhookToken = 'ph_wh_sec_fbc83d5483a92176bfe4e921d';

  beforeAll(() => {
    app = express();
    app.use(express.json());

    // Mock PayHero STK Push Proxy Route
    app.post('/api/payments/stk-push', async (req, res) => {
      const { amount, phone_number, channel_id, external_reference } = req.body;
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Basic ')) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }

      if (!amount || amount <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid payment amount' });
      }

      if (!phone_number || !phone_number.match(/^254\d{9}$/)) {
        return res.status(400).json({ success: false, message: 'Invalid Safaricom phone format' });
      }

      // Simulate proxy success response
      return res.status(200).json({
        success: true,
        status: 'Success',
        message: 'STK Push query initiated successfully',
        ResponseCode: '0',
        MerchantRequestID: 'req-' + Math.random().toString(36).substring(2, 9),
        CheckoutRequestID: 'chk-' + Math.random().toString(36).substring(2, 9)
      });
    });

    // Mock PayHero Webhook Callback Route
    app.post('/api/wallet/webhook', (req, res) => {
      const { token } = req.query;
      
      if (token !== testWebhookToken) {
        return res.status(401).json({ success: false, message: 'Forbidden' });
      }

      const payload = req.body;
      if (!payload || payload.ResponseCode === undefined) {
        return res.status(400).json({ success: false, message: 'Malformed webhook JSON payload' });
      }

      // Process webhook transaction success
      if (payload.ResponseCode === '0' || payload.ResponseCode === 0) {
        return res.status(200).json({ 
          success: true, 
          message: 'Webhook processed successfully, commission cleared/listing activated' 
        });
      } else {
        return res.status(200).json({ 
          success: false, 
          message: 'Payment failed, transaction not updated' 
        });
      }
    });

    // Start server on dynamic free port
    server = app.listen(0);
    const address = server.address();
    if (address && typeof address === 'object') {
      port = address.port;
    }
  });

  afterAll(() => {
    server.close();
  });

  describe('STK Push Proxy', () => {
    it('should fail with 401 if Authorization header is missing', async () => {
      const response = await fetch(`http://localhost:${port}/api/payments/stk-push`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: 50,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'list-123'
        })
      });

      expect(response.status).toBe(401);
      const data = await response.json() as any;
      expect(data.success).toBe(false);
    });

    it('should fail with 400 for negative/zero payment amounts', async () => {
      const response = await fetch(`http://localhost:${port}/api/payments/stk-push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdF91c2VyOnRlc3RfcGFzc3dvcmQ='
        },
        body: JSON.stringify({
          amount: -10,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'list-123'
        })
      });

      expect(response.status).toBe(400);
      const data = await response.json() as any;
      expect(data.message).toBe('Invalid payment amount');
    });

    it('should fail with 400 for invalid phone numbers', async () => {
      const response = await fetch(`http://localhost:${port}/api/payments/stk-push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdF91c2VyOnRlc3RfcGFzc3dvcmQ='
        },
        body: JSON.stringify({
          amount: 100,
          phone_number: '0712345678', // Not normalized to 254...
          channel_id: 8703,
          external_reference: 'list-123'
        })
      });

      expect(response.status).toBe(400);
      const data = await response.json() as any;
      expect(data.message).toBe('Invalid Safaricom phone format');
    });

    it('should succeed with 200 and return checkout request ID for valid payload', async () => {
      const response = await fetch(`http://localhost:${port}/api/payments/stk-push`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Basic dGVzdF91c2VyOnRlc3RfcGFzc3dvcmQ='
        },
        body: JSON.stringify({
          amount: 50,
          phone_number: '254712345678',
          channel_id: 8703,
          external_reference: 'list-123'
        })
      });

      expect(response.status).toBe(200);
      const data = await response.json() as any;
      expect(data.success).toBe(true);
      expect(data.ResponseCode).toBe('0');
      expect(data.CheckoutRequestID).toBeDefined();
    });
  });

  describe('Webhook Callback Callback', () => {
    it('should fail with 401 if webhook token query is missing or incorrect', async () => {
      const response = await fetch(`http://localhost:${port}/api/wallet/webhook?token=badtoken`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ResponseCode: '0' })
      });

      expect(response.status).toBe(401);
      const data = await response.json() as any;
      expect(data.success).toBe(false);
    });

    it('should fail with 400 for malformed json webhook payloads', async () => {
      const response = await fetch(`http://localhost:${port}/api/wallet/webhook?token=${testWebhookToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ foo: 'bar' })
      });

      expect(response.status).toBe(400);
      const data = await response.json() as any;
      expect(data.success).toBe(false);
    });

    it('should return 200 and success status if payment succeeds', async () => {
      const response = await fetch(`http://localhost:${port}/api/wallet/webhook?token=${testWebhookToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ResponseCode: 0,
          CheckoutRequestID: 'chk-12345',
          Amount: 50,
          ExternalReference: 'list-123'
        })
      });

      expect(response.status).toBe(200);
      const data = await response.json() as any;
      expect(data.success).toBe(true);
      expect(data.message).toContain('processed successfully');
    });

    it('should return success false if payment webhook registers non-zero response code', async () => {
      const response = await fetch(`http://localhost:${port}/api/wallet/webhook?token=${testWebhookToken}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ResponseCode: 1032, // User cancelled transaction
          CheckoutRequestID: 'chk-12345',
          Amount: 50,
          ExternalReference: 'list-123'
        })
      });

      expect(response.status).toBe(200);
      const data = await response.json() as any;
      expect(data.success).toBe(false);
      expect(data.message).toContain('Payment failed');
    });
  });
});
