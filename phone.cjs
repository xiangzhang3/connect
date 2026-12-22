/* A private demonstration on the current LAN. Serves the app's static files only. */
const http = require("node:http"),
  fs = require("node:fs"),
  crypto = require("node:crypto"),
  os = require("node:os"),
  path = require("node:path");
const entry = Object.entries(os.networkInterfaces())
  .filter(([name]) => /^en\d+$/.test(name))
  .flatMap(([, a]) => a)
  .find(
    (a) =>
      a.family === "IPv4" &&
      /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address),
  );
if (!entry) throw Error("未找到局域网 IP");
const host = entry.address,
  prefix = "/" + crypto.randomBytes(12).toString("hex") + "/",
  url = "http://" + host + ":4174" + prefix;
const mime = {
  html: "text/html; charset=utf-8",
  css: "text/css",
  js: "text/javascript; charset=utf-8",
  png: "image/png",
  webp: "image/webp",
  svg: "image/svg+xml",
  webmanifest: "application/manifest+json",
};
const tmp = path.join(__dirname, "output", "playwright");
fs.mkdirSync(tmp, { recursive: true });
http
  .createServer((req, res) => {
    const p = req.url.split("?")[0],
      name = p.slice(prefix.length) || "index.html";
    if (
      !["GET", "HEAD"].includes(req.method) ||
      !p.startsWith(prefix) ||
      !/^([a-zA-Z0-9_-]+\/)*[\w-]+\.(html|css|js|png|webp|svg|webmanifest)$/.test(
        name,
      ) ||
      name === "desktop.js"
    )
      return res.writeHead(404).end();
    fs.readFile(path.join(__dirname, "app-shell", name), (err, data) => {
      if (err) return res.writeHead(404).end();
      if (name === "index.html")
        data = data
          .toString()
          .replace('<script src="desktop.js"></script>', "");
      res.writeHead(200, {
        "Content-Type": mime[name.split(".").pop()],
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(data);
    });
  })
  .listen(4174, host, async () => {
    fs.writeFileSync(path.join(tmp, "url.txt"), url);
    const qr = require("qrcode");
    await qr.toFile(path.join(tmp, "connect-phone.png"), url, {
      margin: 3,
      width: 440,
      color: { dark: "#111a36" },
    });
    require("./desktop.cjs");
    console.log(url);
  });
