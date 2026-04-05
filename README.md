# Summit Air — AI Phone Agent

Inbound call handler for Summit Air Heating & Cooling. Built on Vapi.ai.

## Stack
- **Voice platform:** Vapi.ai (telephony + STT + LLM + TTS in one)
- **LLM:** GPT-4o (fast, natural conversation)
- **Voice:** ElevenLabs Rachel (warm, human)
- **STT:** Deepgram Nova-2 (HVAC vocabulary handles great)
- **Webhook:** Express.js on Railway

## Setup (15 minutes)

### 1. Vapi Account
1. Sign up at https://vapi.ai
2. Get your API key from Dashboard → Account
3. Add a payment method (needed for phone numbers — ~$2/mo)

### 2. Deploy Webhook
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy
railway login
railway init
railway up
```
Copy the deployment URL (e.g. `https://summit-air-production.up.railway.app`)

### 3. Wire It Up
```bash
export VAPI_API_KEY=your_vapi_key_here
export WEBHOOK_URL=https://your-railway-url.up.railway.app
chmod +x deploy.sh
./deploy.sh
```

### 4. Call It
The script outputs your phone number. Call it.

## Triage Logic

| Situation | Response |
|-----------|----------|
| Gas smell / CO alarm | Emergency protocol → 911 → flag dispatcher |
| No heat + elderly/infant/medical | Priority flag → 15-min callback promise |
| No heat/AC (no vulnerable persons) | Urgent → same-day/next-morning |
| Maintenance / routine | Normal scheduling |

## Endpoints
- `GET /appointments` — view all booked appointments
- `GET /alerts` — view priority flags
- `GET /health` — server health check
- `POST /vapi/tool` — Vapi function call webhook
- `POST /vapi/events` — Vapi call event webhook (end-of-call reports)

## Conversation Design Notes
- Agent persona: "Maya" — warm, calm, competent
- Avoids robotic form-reading patterns
- Handles off-script gracefully (interruptions, venting, confusion)
- Confirms booking with confirmation number before hanging up
- Post-call structured data extraction via Vapi analysis plan
