#!/bin/bash
# Summit Air — Deploy & Wire Up
# Run this after setting VAPI_API_KEY and WEBHOOK_URL environment variables

set -e

VAPI_KEY=${VAPI_API_KEY:?"Set VAPI_API_KEY first"}
WEBHOOK=${WEBHOOK_URL:?"Set WEBHOOK_URL first (e.g. https://summit-air.up.railway.app)"}

echo "🔧 Patching webhook URLs in agent config..."
sed "s|WEBHOOK_URL|$WEBHOOK|g" vapi-agent.json > vapi-agent-deployed.json

echo "📡 Creating Vapi assistant..."
RESPONSE=$(curl -s -X POST https://api.vapi.ai/assistant \
  -H "Authorization: Bearer $VAPI_KEY" \
  -H "Content-Type: application/json" \
  -d @vapi-agent-deployed.json)

ASSISTANT_ID=$(echo $RESPONSE | python3 -c "import sys,json; print(json.load(sys.stdin).get('id','ERROR'))")

if [ "$ASSISTANT_ID" = "ERROR" ]; then
  echo "❌ Failed to create assistant:"
  echo $RESPONSE | python3 -m json.tool
  exit 1
fi

echo "✅ Assistant created: $ASSISTANT_ID"
echo ""
echo "📞 Buying a phone number..."
NUMBER_RESPONSE=$(curl -s -X POST https://api.vapi.ai/phone-number \
  -H "Authorization: Bearer $VAPI_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"provider\": \"twilio\",
    \"areaCode\": \"704\",
    \"assistantId\": \"$ASSISTANT_ID\",
    \"name\": \"Summit Air Main Line\"
  }")

PHONE_NUMBER=$(echo $NUMBER_RESPONSE | python3 -c "import sys,json; print(json.load(sys.stdin).get('number','ERROR'))")

if [ "$PHONE_NUMBER" = "ERROR" ]; then
  echo "⚠️  Phone number provisioning response:"
  echo $NUMBER_RESPONSE | python3 -m json.tool
  echo ""
  echo "You may need to add a payment method to Vapi to buy a number."
  echo "Assistant ID to use manually: $ASSISTANT_ID"
else
  echo "✅ Phone number: $PHONE_NUMBER"
  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "🎉 Summit Air AI Agent is LIVE"
  echo "📞 Call: $PHONE_NUMBER"
  echo "🤖 Assistant ID: $ASSISTANT_ID"
  echo "🔗 Webhook: $WEBHOOK"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
fi

echo "$ASSISTANT_ID" > .assistant-id
echo "$PHONE_NUMBER" > .phone-number
