const http = require("node:http");
const { readFile } = require("node:fs/promises");
const path = require("node:path");

const port = Number.parseInt(process.env.PORT || "3000", 10);
const host = process.env.HOST || "0.0.0.0";
const indexPath = path.join(__dirname, "public", "index.html");

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host || "localhost"}`).pathname;

  if (pathname === "/health") {
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (pathname !== "/") {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  try {
    const page = await readFile(indexPath);
    response.writeHead(200, {
      "cache-control": "no-store",
      "content-type": "text/html; charset=utf-8"
    });
    response.end(page);
  } catch (error) {
    console.error("Unable to render the frontend", error);
    response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    response.end("Unable to render the frontend");
  }
});

server.listen(port, host, () => {
  console.log(`newccc is ready at http://${host}:${port}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
