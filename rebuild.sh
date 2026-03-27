#!/bin/bash
set -e

CONTAINER_NAME="topid-landing"
IMAGE_NAME="topid-landing"
PORT=5174
ENV_FILE="artifacts/topid-landing/.env"

echo "=== Pulling latest code..."
git pull origin main 2>/dev/null || echo "Skipping git pull"

echo "=== Writing .env..."
cat > "$ENV_FILE" <<'EOF'
VITE_DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/1485208784010870907/7WY9mO7JUBJMfh_4VZBmqtCXVpRyeD3FTaJlfPxQ3U4a0Fnl9-YjThmY8i7Zr4mmq5uM
EOF

echo "=== Stopping old container..."
docker stop "$CONTAINER_NAME" 2>/dev/null && docker rm "$CONTAINER_NAME" 2>/dev/null || true

echo "=== Building Docker image..."
docker build -t "$IMAGE_NAME" .

echo "=== Starting container on port $PORT..."
docker run -d \
  --name "$CONTAINER_NAME" \
  -p "$PORT:$PORT" \
  --restart unless-stopped \
  "$IMAGE_NAME"

echo ""
echo "=== Done! Landing page running at http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo 'localhost'):$PORT"
echo "=== Logs: docker logs -f $CONTAINER_NAME"
