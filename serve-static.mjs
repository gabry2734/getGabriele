import http from "http";
import fs from "fs";
import path from "path";

const outDir = path.resolve("out");
const port = 3000;

const mime = {
  ".html": "text/html;charset=utf-8",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};

function send(res, code, filePath) {
  const ext = path.extname(filePath);
  res.writeHead(code, { "Content-Type": mime[ext] || "application/octet-stream", "Cache-Control": "no-cache" });
  fs.createReadStream(filePath).pipe(res);
}

http.createServer((req, res) => {
  // Strip /getGabriele prefix (GitHub Pages basePath)
  const url = req.url.replace(/^\/getGabriele/, "") || "/";

  // Map / → /it/index.html
  const segments = url.replace(/\/$/, "").split("/").filter(Boolean);
  if (segments.length === 0) {
    return send(res, 200, path.join(outDir, "it", "index.html"));
  }

  // Try exact file: e.g. /foo → out/foo | out/foo.html | out/foo/index.html
  const candidates = [
    path.join(outDir, ...segments),
    path.join(outDir, ...segments) + ".html",
    path.join(outDir, ...segments, "index.html"),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return send(res, 200, candidate);
    }
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found: " + req.url);
}).listen(port, () => {
  console.log(`\n  ✓ http://localhost:${port}/getGabriele/\n`);
});
