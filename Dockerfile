FROM node:20-alpine

RUN corepack enable && corepack prepare pnpm@9.1.1 --activate

WORKDIR /app

# Copy workspace config
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json tsconfig.json ./

# Copy all workspace packages
COPY lib/ ./lib/
COPY scripts/ ./scripts/
COPY artifacts/ ./artifacts/
COPY attached_assets/ ./attached_assets/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Environment variables
ENV PORT=5174
ENV BASE_PATH=/

EXPOSE 5174

# Default: run dev server
CMD ["pnpm", "--filter", "@workspace/topid-landing", "dev"]
