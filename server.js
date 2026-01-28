const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT_DIR = __dirname;
const CHAT_FILE = path.join(ROOT_DIR, "data", "chat.txt");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".txt": "text/plain; charset=utf-8"
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readChat() {
  try {
    const data = fs.readFileSync(CHAT_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    return [];
  }
}

function writeChat(messages) {
  fs.mkdirSync(path.dirname(CHAT_FILE), { recursive: true });
  fs.writeFileSync(CHAT_FILE, JSON.stringify(messages, null, 2));
}

function collectBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function handleChat(req, res) {
  if (req.method === "GET") {
    const messages = readChat();
    sendJson(res, 200, messages);
    return;
  }

  if (req.method === "POST") {
    collectBody(req)
      .then((body) => {
        const payload = body ? JSON.parse(body) : {};
        const text = typeof payload.text === "string" ? payload.text.trim() : "";

        if (!text) {
          sendJson(res, 400, { error: "Text is required" });
          return;
        }

        const messages = readChat();
        const message = {
          id: Date.now(),
          text,
          time: new Date().toISOString()
        };

        messages.push(message);
        writeChat(messages);
        sendJson(res, 201, message);
      })
      .catch(() => sendJson(res, 400, { error: "Invalid JSON" }));
    return;
  }

  sendJson(res, 405, { error: "Method not allowed" });
}

function handleStatic(req, res) {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  const decodedPath = decodeURIComponent(requestUrl.pathname);
  const safePath = decodedPath === "/" ? "/index.html" : decodedPath;
  const relativePath = safePath.replace(/^\/+/, "");
  const filePath = path.join(ROOT_DIR, relativePath);

  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (error || !stats.isFile()) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.url.startsWith("/api/chat")) {
    handleChat(req, res);
    return;
  }

  handleStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
