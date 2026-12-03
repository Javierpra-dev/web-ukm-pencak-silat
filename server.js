const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT ? Number(process.env.PORT) : 8080;
const ROOT_DIR = path.resolve(__dirname);

// Daftar ekstensi statis publik yang diizinkan untuk disajikan
const MIME_TYPES = Object.freeze({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".glb": "model/gltf-binary"
});

// Whitelist file publik di root — file internal (server.js, package.json, .vscode, .env, dll.) otomatis diblokir
const ALLOWED_ROOT_FILES = new Set([
  "index.html",
  "style.css",
  "script.js",
  "data.js"
]);

// HTTP Security Headers standar produksi (anti-XSS, anti-Clickjacking, anti-MIME Sniffing)
const SECURITY_HEADERS = Object.freeze({
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join("; "),
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-XSS-Protection": "0"
});

// Rate Limiter sederhana per IP (maksimal 240 request per menit per IP) untuk mencegah flood/DoS ringan
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQ = 240;
const ipHits = new Map();

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of ipHits.entries()) {
    if (now > entry.resetAt) ipHits.delete(ip);
  }
}, RATE_WINDOW_MS).unref();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQ;
}

function sendError(res, statusCode, message) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(message);
}

const server = http.createServer((req, res) => {
  // 1. Batasi hanya method GET dan HEAD (website statis tidak menerima POST/PUT/DELETE)
  if (req.method !== "GET" && req.method !== "HEAD") {
    sendError(res, 405, "405 - Method tidak diizinkan");
    return;
  }

  // 2. Cek Rate Limit per IP
  const clientIp = req.socket.remoteAddress || "unknown";
  if (isRateLimited(clientIp)) {
    sendError(res, 429, "429 - Terlalu banyak permintaan, coba lagi beberapa saat");
    return;
  }

  // 3. Parsing URL secara aman (mencegah crash URIError & null-byte injection)
  let cleanUrl;
  try {
    const rawPath = (req.url || "/").split("?")[0];
    cleanUrl = decodeURIComponent(rawPath);
  } catch (_) {
    sendError(res, 400, "400 - Permintaan URL tidak valid");
    return;
  }

  if (cleanUrl.includes("\0")) {
    sendError(res, 400, "400 - Karakter tidak valid");
    return;
  }

  // 4. Normalisasi path & blokir Path Traversal (../) serta file/folder tersembunyi (dotfile)
  const relPath = (cleanUrl === "/" ? "index.html" : cleanUrl.replace(/^\/+/, ""))
    .replace(/\\/g, "/");

  const segments = relPath.split("/");
  if (segments.some((seg) => seg === "" || seg === "." || seg === ".." || seg.startsWith("."))) {
    sendError(res, 403, "403 - Akses ditolak");
    return;
  }

  // 5. Terapkan whitelist: hanya file publik root atau folder /assets/ yang boleh diakses
  const isAllowedRoot = segments.length === 1 && ALLOWED_ROOT_FILES.has(segments[0]);
  const isAllowedAsset = segments.length >= 2 && segments[0] === "assets";
  if (!isAllowedRoot && !isAllowedAsset) {
    sendError(res, 403, "403 - Akses ditolak");
    return;
  }

  const resolvedPath = path.resolve(ROOT_DIR, relPath);
  if (!resolvedPath.startsWith(ROOT_DIR + path.sep)) {
    sendError(res, 403, "403 - Akses ditolak");
    return;
  }

  const ext = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_TYPES[ext];
  if (!contentType) {
    sendError(res, 403, "403 - Tipe file tidak diizinkan");
    return;
  }

  fs.stat(resolvedPath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      sendError(res, 404, "404 - File tidak ditemukan");
      return;
    }

    const headers = {
      ...SECURITY_HEADERS,
      "Content-Type": contentType,
      "Content-Length": stats.size,
      "Cache-Control":
        ext === ".html" || ext === ".js" || ext === ".css"
          ? "no-cache"
          : "public, max-age=3600"
    };

    if (req.method === "HEAD") {
      res.writeHead(200, headers);
      res.end();
      return;
    }

    fs.readFile(resolvedPath, (readErr, data) => {
      if (readErr) {
        sendError(res, 500, "500 - Terjadi kesalahan pada server");
        return;
      }
      res.writeHead(200, headers);
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  console.log("====================================================");
  console.log("Server Aman UKM Pencak Silat USM sudah jalan!");
  console.log("Buka di browser: http://localhost:" + PORT);
  console.log("Tekan Ctrl + C untuk menghentikan server.");
  console.log("====================================================");
});
