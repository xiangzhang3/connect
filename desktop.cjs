const fs = require("node:fs");
const png = fs
  .readFileSync("output/playwright/connect-phone.png")
  .toString("base64");
const url = fs.readFileSync("output/playwright/url.txt", "utf8");
fs.writeFileSync(
  "app-shell/desktop.js",
  `if (location.hostname === '127.0.0.1') {
 const el=document.createElement('aside');
 el.id='phoneqr';el.innerHTML='<a href="${url}" target="_blank" rel="noopener"><img src="data:image/png;base64,${png}" alt="同一 Wi-Fi 手机预览二维码"></a><b>手机扫码体验</b><small>和电脑连接同一 Wi-Fi</small>';
 document.body.appendChild(el);
}`,
);
