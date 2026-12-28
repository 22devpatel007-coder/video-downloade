FROM node:22-slim

COPY --from=denoland/deno:bin /deno /usr/local/bin/deno

RUN apt-get update && \
    apt-get install -y --no-install-recommends ffmpeg python3 python3-pip curl && \
    pip3 install --no-cache-dir --break-system-packages -U "yt-dlp[default]" && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV NODE_ENV=production
ENV XDG_CACHE_HOME=/tmp/.cache

EXPOSE 5000

CMD ["node", "src/server.js"]