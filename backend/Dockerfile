FROM node:20-slim

# ffmpeg, python3/pip, git (for PO token provider clone), yt-dlp + PO token plugin
RUN apt-get update && \
    apt-get install -y --no-install-recommends ffmpeg python3 python3-pip git curl && \
    pip3 install --no-cache-dir --break-system-packages yt-dlp yt-dlp-get-pot bgutil-ytdlp-pot-provider && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

# PO Token provider server (sidecar, listens on localhost:4416)
RUN git clone --depth 1 https://github.com/Brainicism/bgutil-ytdlp-pot-provider.git /opt/bgutil-provider && \
    cd /opt/bgutil-provider/server && npm install && npx tsc

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .
COPY start.sh ./start.sh
RUN chmod +x start.sh

ENV NODE_ENV=production

EXPOSE 5000

CMD ["./start.sh"]