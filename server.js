const { createServer } = require("https");
const { parse } = require("url");
const next = require("next");
const fs = require("fs");

const app = next({ dev: false });
const handle = app.getRequestHandler();

const httpsOptions = {
  key: fs.readFileSync("/etc/letsencrypt/live/accio.cognus.cl/privkey.pem"),
  cert: fs.readFileSync("/etc/letsencrypt/live/accio.cognus.cl/fullchain.pem"),
};

app.prepare().then(() => {
  createServer(httpsOptions, (req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(443, "::", () => {
    console.log("🚀 HTTPS server running on https://[::]:443");
  });
});
