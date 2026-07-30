# Stage 1: Build & Compilation Environment
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package metadata first to optimize Docker layer caching
COPY package*.json ./
RUN npm ci

# Copy application source code
COPY . .

# Build Vite application and bundle server script
RUN npm run build

# Stage 2: Minimal Production Runtime Container
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy compiled dist and backend server artifacts from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/serve-dist.js ./serve-dist.js
COPY --from=builder /app/package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Security hardening: execute application as non-root user
USER node

EXPOSE 3000

CMD ["node", "server.js"]
