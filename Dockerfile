FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
FROM node:24-slim AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM node:24-slim
ENV NODE_ENV=production PORT=8080 HOSTNAME=0.0.0.0 \
    GOOGLE_CLOUD_PROJECT=ia-sentire-customs-broker \
    FIRESTORE_DATABASE_ID=fonea \
    FONEA_BUCKET=fonea-bucket
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 8080
CMD ["node", "server.js"]
