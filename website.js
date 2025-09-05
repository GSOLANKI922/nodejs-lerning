const http = require("http");
const fs = require("fs");

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  console.log(req.url);

  res.setHeader("Content-Type", "text/html");
  if (req.url === "/") {
    res.statusCode = 200;
    res.end("<h1>hello world</h1>");
  } else if (req.url === "/home") {
    res.statusCode = 200;
    const data = fs.readFileSync("index.html", "utf-8");
    res.end(data);
  } else {
    res.statusCode = 404;
    res.end("<h1>404 page not found</h1>");
  }
});

server.listen(port, () => {
  console.log("Server is listening on port", port);
});
