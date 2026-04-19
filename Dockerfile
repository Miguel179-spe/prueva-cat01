# Use Node.js 20 as base
FROM node:20-slim AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM node:20-slim

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm ci --omit=dev

# Copy built files and server
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
# We need tsx to run the server if it's .ts or we could compile it. 
# Instructions say node supports TS type stripping natively in some versions, 
# but for safety in Docker we'll use tsx or compile.
# Let's keep it simple and use tsx in production too if needed, 
# or use node if it's simple enough.
# Actually, let's just use tsx for production too to avoid build step for server.
RUN npm install -g tsx

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["tsx", "server.ts"]
