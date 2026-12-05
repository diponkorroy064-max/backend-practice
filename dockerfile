# Stage 1: Builder
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Enable corepack for pnpm
RUN corepack enable

# Copy dependency files first for layer caching
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install all dependencies
RUN pnpm install --frozen-lockfile

# Copy prisma schema & source files
COPY prisma ./prisma
COPY tsconfig.json ./
COPY src ./src

# Generate Prisma client and compile TypeScript
RUN pnpm exec prisma generate
RUN pnpm exec tsc

# --- Stage 2: Production Runner ---
FROM node:20-alpine AS runner

# Set working directory and environment
WORKDIR /app
ENV NODE_ENV=production

# Enable corepack for pnpm
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

# Copy compiled output, prisma files, and generated client
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Create uploads directory
RUN mkdir -p uploads

EXPOSE 5000

CMD ["pnpm", "dev"]

