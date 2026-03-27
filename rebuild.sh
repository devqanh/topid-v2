#!/bin/bash
set -e

CONTAINER_NAME="topid-landing"
IMAGE_NAME="topid-landing"
PORT=5174

echo "=== Pulling latest code..."
git pull origin main 2>/dev/null || echo "Skipping git pull"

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
