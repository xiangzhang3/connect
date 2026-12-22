const http = require("node:http"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const dir = path.join(__dirname, "app-shell"),
  types = {
    html: "text/html; charset=utf-8",
    js: "text/javascript; charset=utf-8",
    css: "text/css; charset=utf-8",
    png: "image/png",
    svg: "image/svg+xml",
    jpg: "image/jpeg",
    webmanifest: "application/manifest+json",
    webp: "image/webp",
    json: "application/json",
    woff2: "font/woff2",
  };
const watchers = new Set();
fs.watch(dir, { recursive: true }, (_, name) => {
  if (!name?.startsWith("."))
    for (const res of watchers) res.write("data: update\n\n");
});
const host = process.env.HOST || "127.0.0.1";
http
  .createServer((req, res) => {
    let file;
    try {
      file = decodeURIComponent(new URL(req.url, "http://localhost/").pathname);
    } catch {
      return res.writeHead(400).end();
    }
    if (file === "/events") {
      res.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
      });
      res.write(": connect\n\n");
      watchers.add(res);
      req.on("close", () => watchers.delete(res));
      return;
    }
    if (file === "/") file = "/index.html";
    const ext = file.split(".").at(-1);
    if (
      !/^\/[\w.-]+(?:\/[\w.-]+)*$/.test(file) ||
      file.includes("..") ||
      !(ext in types)
    )
      return res.writeHead(404).end();
    fs.readFile(path.join(dir, file), (err, data) => {
      if (err) return res.writeHead(404).end();
      if (ext === "html")
        data = data
          .toString()
          .replace(
            "</body>",
            `<script>let ev=new EventSource('/events'),timer;ev.onmessage=()=>{clearTimeout(timer);timer=setTimeout(()=>location.reload(),600)}</script></body>`,
          );
      res.writeHead(200, {
        "Content-Type": types[ext],
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  })
  .listen(4173, host, () =>
    console.log(
      "Connect preview http://" + host + ":4173",
      Object.values(os.networkInterfaces())
        .flat()
        .filter((a) => a.family === "IPv4" && !a.internal)
        .map((a) => a.address),
    ),
  );
