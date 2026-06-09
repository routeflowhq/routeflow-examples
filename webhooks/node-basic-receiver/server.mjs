import http from "node:http";

const port = Number(process.env.PORT || 8787);

const server = http.createServer((req, res) => {
  if (req.method !== "POST" || req.url !== "/webhook") {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
    return;
  }

  let body = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => {
    body += chunk;
  });
  req.on("end", () => {
    try {
      const payload = body ? JSON.parse(body) : {};
      console.log(JSON.stringify({ receivedAt: new Date().toISOString(), payload }));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "invalid_json" }));
    }
  });
});

server.listen(port, () => {
  console.log(`Webhook receiver listening on http://localhost:${port}/webhook`);
});
