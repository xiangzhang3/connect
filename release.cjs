const fs = require("node:fs");
const read = (file) => fs.readFileSync("app-shell/" + file, "utf8");
const src = read("index.html").replace(
  '<script src="desktop.js"></script>',
  "",
);
fs.mkdirSync("dist", { recursive: true });
for (const name of ["app.js", "icons.js", "design.css"])
  fs.writeFileSync("dist/" + name, read(name));
fs.writeFileSync("dist/index.html", src);
let single = src.replace(
  '<link rel="stylesheet" href="design.css">',
  () => "<style>" + read("design.css") + "</style>",
);
for (const script of ["icons.js", "app.js"])
  single = single.replace(
    '<script src="' + script + '"></script>',
    () => "<script>" + read(script) + "</script>",
  );
single +=
  "\n<!--\n" +
  fs.readFileSync("LUCIDE-LICENSE", "utf8").replaceAll("--", "—") +
  "\n-->";
fs.writeFileSync("Connect-v0.1.html", single);
