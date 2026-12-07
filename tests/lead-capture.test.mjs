import test from 'node:test';
import assert from 'node:assert/strict';
import { captureWebsiteLead } from '../src/lib/crm/leadCapture.ts';

test('pickup lead capture forwards the idempotency key and original visitor IP', async () => {
  let request;
  const result = await captureWebsiteLead({
    name: 'Test Customer', phone: '+91 86606 63776', device: 'iPhone',
    issue: 'Doorstep pickup · Halasuru', source: 'pickup',
    campaign: 'doorstep-pickup', page: '/#pickup', eventId: 'PU-TEST-1234'
  }, 'https://red-apple-preview.vercel.app/api/pickup-booking', new Headers({
    'x-forwarded-for': '203.0.113.10, 10.0.0.1', 'x-real-ip': '203.0.113.10'
  }), async (url, init) => {
    request = { url: String(url), init, body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ accepted: true, persisted: true, crmLeadId: 'ld_test', deduplicated: false }), { status: 202 });
  });
  assert.equal(request.url, 'https://red-apple-preview.vercel.app/api/lead');
  assert.equal(request.body.eventId, 'PU-TEST-1234');
  assert.equal(request.body.campaign, 'doorstep-pickup');
  assert.equal(request.init.headers.get('x-forwarded-for'), '203.0.113.10, 10.0.0.1');
  assert.equal(result.persisted, true);
  assert.equal(result.crmLeadId, 'ld_test');
});

test('pickup lead capture fails open when CRM lead endpoint is unavailable', async () => {
  const result = await captureWebsiteLead({ name: 'Test Customer', phone: '8660663776', eventId: 'PU-TEST-5678' },
    'https://red-apple-preview.vercel.app/api/pickup-booking', new Headers(), async () => { throw new Error('offline'); });
  assert.equal(result.accepted, false);
  assert.equal(result.persisted, false);
  assert.equal(result.crmLeadId, null);
});
