const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const dayjs = require('dayjs');
const Airtable = require('airtable');

const app = express();
app.use(cors());
app.use(express.json());

// ──────────────────────────────────────────────
// AIRTABLE SETUP
// ──────────────────────────────────────────────
const base = new Airtable({ apiKey: process.env.AIRTABLE_TOKEN }).base(process.env.AIRTABLE_BASE_ID);

const TABLES = {
  calls:          'Calls',
  appointments:   'Appointments',
  priorityAlerts: 'Priority Alerts'
};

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
      const confirmationNumber = `SA-${Math.floor(10000 + Math.random() * 90000)}`;
      const phone = args.phone || message.call?.customer?.number || 'unknown';
      const now = new Date().toISOString();

      try {
        // 1. Create a Call record
        const callRecord = await base(TABLES.calls).create({
          'Caller Name':    args.name,
          'Phone Number':   phone,
          'Call Date/Time': now,
          'Call Status':    'Handled',
          'Call Outcome':   'Appointment Scheduled',
          'Vapi Call ID':   message.call?.id || '',
          'Call Notes':     args.notes || ''
        });

        // 2. Create linked Appointment record
        await base(TABLES.appointments).create({
          'Appointment Name':   `${args.name} — ${args.issue_type || 'Service'}`,
          'Appointment Status': 'Pending',
          'Address':            args.apt_unit ? `${args.address}, Unit ${args.apt_unit}` : (args.address || ''),
          'Confirmation Number': confirmationNumber,
          'Issue Type':         args.issue_type || '',
          'Service Type':       args.service_type === 'commercial' ? 'Commercial' : 'Residential',
          'Urgency':            capitalize(args.urgency || 'routine'),
          'Availability':       args.availability || '',
          'Appointment Notes':  args.notes || '',
          'Linked Call':        [callRecord.id]
        });

        console.log(`[BOOKING] ${confirmationNumber} → Airtable`);
      } catch (err) {
        console.error('[AIRTABLE ERROR]', err.message);
      }

      results.push({
        toolCallId: id,
        result: JSON.stringify({
          success: true,
          confirmation_number: confirmationNumber,
          message: `Appointment booked. Confirmation number: ${confirmationNumber}`
        })
      });

    } else if (fn.name === 'flag_priority') {
      const phone = args.phone || message.call?.customer?.number || 'unknown';

      try {
        await base(TABLES.priorityAlerts).create({
          'Caller Name':  args.caller_name,
          'Phone':        phone,
          'Address':      args.apt_unit ? `${args.address}, Unit ${args.apt_unit}` : (args.address || ''),
          'Reason':       formatReason(args.reason),
          'Description':  args.description || '',
          'Vapi Call ID': message.call?.id || '',
          'Resolved':     false
        });

        console.log(`🚨 [PRIORITY ALERT] → Airtable`);
      } catch (err) {
        console.error('[AIRTABLE ERROR]', err.message);
      }

      results.push({
        toolCallId: id,
        result: JSON.stringify({
          success: true,
          message: 'Priority alert sent to on-call dispatcher'
        })
      });

    } else if (fn.name === 'check_availability') {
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
// VAPI CALL EVENT WEBHOOK — logs end-of-call summary
// ──────────────────────────────────────────────
app.post('/vapi/events', async (req, res) => {
  const { message } = req.body;

  if (message?.type === 'end-of-call-report') {
    const vapiCallId = message.call?.id;
    const summary = message.summary || '';
    const duration = message.durationSeconds || 0;
    const endReason = message.endedReason || '';

    console.log('[CALL END]', { vapiCallId, duration, endReason, summary });

    if (vapiCallId) {
      try {
        const records = await base(TABLES.calls)
          .select({ filterByFormula: `{Vapi Call ID} = "${vapiCallId}"`, maxRecords: 1 })
          .firstPage();

        if (records.length > 0) {
          // Call was booked — just update with final stats
          await base(TABLES.calls).update(records[0].id, {
            'Call Duration (sec)': duration,
            'End Reason':          endReason,
            'Call Notes':          summary
          });
        } else {
          // No booking was made — create a record from whatever was captured
          const sd = message.structuredData || {};
          const phone = message.call?.customer?.number || 'unknown';

          await base(TABLES.calls).create({
            'Caller Name':        sd.caller_name || 'Unknown',
            'Phone Number':       phone,
            'Call Date/Time':     new Date().toISOString(),
            'Call Status':        'Incomplete',
            'Call Outcome':       resolveOutcome(endReason, sd),
            'Vapi Call ID':       vapiCallId,
            'Call Duration (sec)': duration,
            'End Reason':         endReason,
            'Call Notes':         summary
          });

          console.log(`[INCOMPLETE CALL] Logged → Airtable (${endReason})`);
        }
      } catch (err) {
        console.error('[AIRTABLE ERROR]', err.message);
      }
    }
  }

  res.sendStatus(200);
});

// ──────────────────────────────────────────────
// HEALTH
// ──────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────
function generateAvailableSlots() {
  const slots = [];
  let d = dayjs().add(1, 'day');
  while (slots.length < 6) {
    const dow = d.day();
    if (dow !== 0 && dow !== 6) {
      slots.push(`${d.format('dddd, MMMM D')} — 8am–12pm`);
      slots.push(`${d.format('dddd, MMMM D')} — 12pm–5pm`);
    }
    d = d.add(1, 'day');
  }
  return slots.slice(0, 6);
}

function resolveOutcome(endReason, structuredData) {
  if (structuredData.was_priority_flagged) return 'Priority Flagged';
  if (endReason === 'customer-ended-call') return 'Caller Hung Up';
  if (endReason === 'silence-timed-out') return 'Silence Timeout';
  if (endReason === 'max-duration-exceeded') return 'Max Duration';
  return 'Incomplete';
}

function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

function formatReason(reason) {
  const map = {
    no_heat_vulnerable: 'No Heat (Vulnerable)',
    no_ac_medical:      'No AC (Medical)',
    gas_smell:          'Gas Smell',
    co_alarm:           'CO Alarm',
    other:              'Other'
  };
  return map[reason] || 'Other';
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Summit Air webhook server running on port ${PORT}`));
