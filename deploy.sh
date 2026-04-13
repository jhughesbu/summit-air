#!/bin/bash
# Summit Air — Deploy
# Usage (quick, no server):
#   export VAPI_API_KEY=your_key_here
#   ./deploy.sh
#
# Usage (full, with webhook):
#   export VAPI_API_KEY=your_key_here
#   export WEBHOOK_URL=https://your-railway-url.up.railway.app
#   ./deploy.sh

set -e

# Load .env if present
if [ -f .env ]; then
  set -a && source .env && set +a
fi

VAPI_KEY=${VAPI_API_KEY:?"VAPI_API_KEY is not set. Add it to .env or run: export VAPI_API_KEY=your_key_here"}
EXISTING_PHONE_ID="2bfbf9da-306d-4148-842c-be43d68a0de4"
EXISTING_PHONE_NUMBER="+19143078832"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Summit Air — Deploying AI Agent"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Step 1: Prepare agent config
if [ -n "$WEBHOOK_URL" ]; then
  echo "🔧 Patching webhook URL into agent config (full mode)..."
  sed "s|WEBHOOK_URL|$WEBHOOK_URL|g" vapi-agent.json > vapi-agent-deployed.json
  echo "   ✓ Webhook: $WEBHOOK_URL"
else
  echo "🔧 No WEBHOOK_URL set — stripping tool calls (conversation-only mode)..."
  # Remove tools array from agent config so no webhook calls are made
  python3 -c "
import json, sys
with open('vapi-agent.json') as f:
    cfg = json.load(f)
# Remove tools that require webhook
cfg.pop('tools', None)
# Update system prompt to not mention booking tool
model = cfg.get('model', {})
if 'messages' in model:
    for m in model['messages']:
        if m.get('role') == 'system':
            m['content'] = m['content'].replace(
                'Use the book_appointment tool',
                'Tell the caller you will note their request and have someone call them back'
            ).replace(
                'Use the flag_priority tool',
                'Tell the caller a dispatcher will call them within 15 minutes'
            )
with open('vapi-agent-deployed.json', 'w') as f:
    json.dump(cfg, f, indent=2)
print('   ✓ Done (no webhook needed)')
"
fi

# Step 2: Create the Vapi assistant
echo ""
echo "🤖 Creating Vapi assistant..."
RESPONSE=$(curl -s -X POST https://api.vapi.ai/assistant \
  -H "Authorization: Bearer $VAPI_KEY" \
  -H "Content-Type: application/json" \
  -d @vapi-agent-deployed.json)

ASSISTANT_ID=$(echo $RESPONSE | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('id','ERROR'))" 2>/dev/null)

if [ "$ASSISTANT_ID" = "ERROR" ] || [ -z "$ASSISTANT_ID" ]; then
  echo "❌ Failed to create assistant. Response:"
  echo $RESPONSE | python3 -m json.tool 2>/dev/null || echo $RESPONSE
  exit 1
fi

echo "   ✓ Assistant ID: $ASSISTANT_ID"

# Step 3: Attach assistant to existing phone number
echo ""
echo "📞 Attaching assistant to $EXISTING_PHONE_NUMBER..."
PATCH_RESPONSE=$(curl -s -X PATCH "https://api.vapi.ai/phone-number/$EXISTING_PHONE_ID" \
  -H "Authorization: Bearer $VAPI_KEY" \
  -H "Content-Type: application/json" \
  -d "{\"assistantId\": \"$ASSISTANT_ID\"}")

PATCHED_ID=$(echo $PATCH_RESPONSE | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('id','ERROR'))" 2>/dev/null)

if [ "$PATCHED_ID" = "ERROR" ] || [ -z "$PATCHED_ID" ]; then
  echo "❌ Failed to attach assistant to phone number. Response:"
  echo $PATCH_RESPONSE | python3 -m json.tool 2>/dev/null || echo $PATCH_RESPONSE
  exit 1
fi

echo "   ✓ Attached"

# Save IDs for reference
echo "$ASSISTANT_ID" > .assistant-id
echo "$EXISTING_PHONE_NUMBER" > .phone-number

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🎉 Summit Air is LIVE"
echo "  📞 Call: $EXISTING_PHONE_NUMBER"
echo "  🤖 Assistant: $ASSISTANT_ID"
if [ -n "$WEBHOOK_URL" ]; then
echo "  🔗 Webhook: $WEBHOOK_URL"
echo ""
echo "  Admin endpoints:"
echo "  → $WEBHOOK_URL/appointments"
echo "  → $WEBHOOK_URL/alerts"
echo "  → $WEBHOOK_URL/health"
fi
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
