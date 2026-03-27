FROM node:20-slim

# Install build tools + pnpm
RUN apt-get update && apt-get install -y python3 make g++ git && \
    rm -rf /var/lib/apt/lists/* && \
    npm install -g pnpm@9

WORKDIR /app

# Copy all files
COPY . .

# Install dependencies
RUN pnpm install --no-frozen-lockfile

# Environment variables
ENV PORT=5174
ENV BASE_PATH=/

EXPOSE 5174

CMD ["pnpm", "--filter", "@workspace/topid-landing", "dev"]
