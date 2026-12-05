FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
COPY public ./public
ENV PORT=9000
EXPOSE 9000
CMD ["node", "src/server.js"]
