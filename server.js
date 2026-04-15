const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 9090;
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=UTF-8",
  ".css": "text/css; charset=UTF-8",
  ".js": "application/javascript; charset=UTF-8",
  ".json": "application/json; charset=UTF-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=UTF-8"
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const normalized = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const resolved = path.join(ROOT, normalized === "/" ? "index.html" : normalized);
  return resolved.startsWith(ROOT) ? resolved : path.join(ROOT, "index.html");
}

const server = http.createServer((req, res) => {
  const filePath = safePath(req.url || "/");
  let targetPath = filePath;

  if (!path.extname(targetPath)) {
    targetPath = path.join(targetPath, "index.html");
  }

  fs.stat(targetPath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      targetPath = path.join(ROOT, "index.html");
    }

    fs.readFile(targetPath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=UTF-8" });
        res.end("Server error");
        return;
      }

      const ext = path.extname(targetPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`WCAG Test Lab running at http://localhost:${PORT}`);
});
