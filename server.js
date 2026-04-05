const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const dayjs = require('dayjs');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store — swap for Airtable/DB in prod
const appointments = [];
const priorityAlerts = [];

// ──────────────────────────────────────────────
// VAPI WEBHOOK ENDPOINT
// Vapi calls this when a tool/function is invoked
// ──────────────────────────────────────────────
app.post('/vapi/tool', async (req, res) => {
  const { message } = req.body;

  if (!message || message.type !== 'tool-calls') {
    return res.json({ results: [] });
  }

  const results = [];

  for (const toolCall of message.toolCallList || []) {
    const { id, function: fn } = toolCall;
    const args = fn.arguments || {};

    console.log(`[TOOL] ${fn.name}`, JSON.stringify(args, null, 2));

    if (fn.name === 'book_appointment') {
      const appt = {
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        name: args.name,
        phone: args.phone || message.call?.customer?.number || 'unknown',
        address: args.address,
        issueType: args.issue_type,
        serviceType: args.service_type, // residential | commercial
        urgency: args.urgency, // routine | urgent | priority | emergency
        availability: args.availability,
        notes: args.notes || '',
        status: 'pending',
        confirmationNumber: `SA-${Math.floor(10000 + Math.random() * 90000)}`
      };

      appointments.push(appt);
      console.log(`[BOOKING] New appointment:`, appt);

      results.push({
        toolCallId: id,
        result: JSON.stringify({
          success: true,
          confirmation_number: appt.confirmationNumber,
          message: `Appointment booked. Confirmation number: ${appt.confirmationNumber}`
        })
      });

    } else if (fn.name === 'flag_priority') {
      const alert = {
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        callerName: args.caller_name,
        phone: args.phone || message.call?.customer?.number || 'unknown',
        address: args.address,
        reason: args.reason, // no_heat_vulnerable | no_ac_medical | gas_smell | other
        description: args.description,
        callId: message.call?.id || 'unknown',
        resolved: false
      };

      priorityAlerts.push(alert);
      console.log(`🚨 [PRIORITY ALERT]:`, alert);

      // In prod: send SMS to on-call dispatcher, PagerDuty, etc.

      results.push({
        toolCallId: id,
        result: JSON.stringify({
          success: true,
          message: 'Priority alert sent to on-call dispatcher'
        })
      });

    } else if (fn.name === 'check_availability') {
      // Return some mock available slots for the next 3 business days
      const slots = generateAvailableSlots();
      results.push({
        toolCallId: id,
        result: JSON.stringify({ available_slots: slots })
      });
    }
  }

  return res.json({ results });
});

// ──────────────────────────────────────────────
// VAPI CALL EVENT WEBHOOK (optional — for logging)
// ──────────────────────────────────────────────
app.post('/vapi/events', (req, res) => {
  const { message } = req.body;
  if (message?.type === 'end-of-call-report') {
    console.log('[CALL END]', {
      duration: message.durationSeconds,
      endReason: message.endedReason,
      summary: message.summary,
      structuredData: message.analysis?.structuredData
    });
  }
  res.sendStatus(200);
});

// ──────────────────────────────────────────────
// ADMIN ENDPOINTS (for review)
// ──────────────────────────────────────────────
app.get('/appointments', (req, res) => res.json(appointments));
app.get('/alerts', (req, res) => res.json(priorityAlerts));
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────
function generateAvailableSlots() {
  const slots = [];
  let d = dayjs().add(1, 'day');
  while (slots.length < 6) {
    const dow = d.day();
    if (dow !== 0 && dow !== 6) { // skip weekends
      slots.push(`${d.format('dddd, MMMM D')} — 8am–12pm`);
      slots.push(`${d.format('dddd, MMMM D')} — 12pm–5pm`);
    }
    d = d.add(1, 'day');
  }
  return slots.slice(0, 6);
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Summit Air webhook server running on port ${PORT}`));
