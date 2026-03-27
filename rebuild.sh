#!/bin/bash
set -e

CONTAINER_NAME="topid-landing"
IMAGE_NAME="topid-landing"
PORT=5174
ENV_FILE=".env"

echo "=== Stopping old container..."
docker stop "$CONTAINER_NAME" 2>/dev/null && docker rm "$CONTAINER_NAME" 2>/dev/null || true

echo "=== Building Docker image..."
docker build -t "$IMAGE_NAME" .

echo "=== Starting container on port $PORT..."
docker run -d \
  --name "$CONTAINER_NAME" \
  -p "$PORT:$PORT" \
  --env-file artifacts/topid-landing/"$ENV_FILE" \
  -e PORT="$PORT" \
  -e BASE_PATH="/" \
  "$IMAGE_NAME"

echo "=== Done! Landing page running at http://localhost:$PORT"
echo "=== Logs: docker logs -f $CONTAINER_NAME"
