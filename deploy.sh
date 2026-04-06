#!/bin/bash
# Summit Air — Full Deploy (Path A)
# Usage:
#   export VAPI_API_KEY=your_key_here
#   export WEBHOOK_URL=https://your-railway-url.up.railway.app
#   ./deploy.sh

set -e

VAPI_KEY=${VAPI_API_KEY:?"VAPI_API_KEY is not set. Run: export VAPI_API_KEY=your_key_here"}
WEBHOOK=${WEBHOOK_URL:?"WEBHOOK_URL is not set. Run: export WEBHOOK_URL=https://your-railway-url.up.railway.app"}

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Summit Air — Deploying AI Agent"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Step 1: Patch webhook URLs into agent config
echo "🔧 Patching webhook URL into agent config..."
sed "s|WEBHOOK_URL|$WEBHOOK|g" vapi-agent.json > vapi-agent-deployed.json
echo "   ✓ Done"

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

# Step 3: Buy a phone number (tries a few area codes)
echo ""
echo "📞 Provisioning phone number..."

for AREA_CODE in 704 980 615 470 737; do
  NUMBER_RESPONSE=$(curl -s -X POST https://api.vapi.ai/phone-number \
    -H "Authorization: Bearer $VAPI_KEY" \
    -H "Content-Type: application/json" \
    -d "{
      \"provider\": \"twilio\",
      \"areaCode\": \"$AREA_CODE\",
      \"assistantId\": \"$ASSISTANT_ID\",
      \"name\": \"Summit Air Main Line\"
    }")

  PHONE_NUMBER=$(echo $NUMBER_RESPONSE | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('number',''))" 2>/dev/null)

  if [ -n "$PHONE_NUMBER" ] && [ "$PHONE_NUMBER" != "None" ]; then
    break
  fi
  echo "   Area code $AREA_CODE unavailable, trying next..."
done

if [ -z "$PHONE_NUMBER" ] || [ "$PHONE_NUMBER" = "None" ]; then
  echo ""
  echo "⚠️  Could not auto-provision a number. You may need to add a payment method in Vapi."
  echo "   Go to: https://app.vapi.ai → Phone Numbers → Buy Number"
  echo "   Then assign Assistant ID: $ASSISTANT_ID"
  echo ""
  echo "   Assistant is live — just needs a number attached."
else
  echo "   ✓ Phone number: $PHONE_NUMBER"
fi

# Save IDs for reference
echo "$ASSISTANT_ID" > .assistant-id
echo "${PHONE_NUMBER:-pending}" > .phone-number

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🎉 Summit Air is LIVE"
if [ -n "$PHONE_NUMBER" ] && [ "$PHONE_NUMBER" != "None" ]; then
echo "  📞 Call: $PHONE_NUMBER"
fi
echo "  🤖 Assistant: $ASSISTANT_ID"
echo "  🔗 Webhook: $WEBHOOK"
echo ""
echo "  Admin endpoints:"
echo "  → $WEBHOOK/appointments"
echo "  → $WEBHOOK/alerts"
echo "  → $WEBHOOK/health"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
