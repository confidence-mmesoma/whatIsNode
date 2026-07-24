const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Welcome to my server");
  } else if (req.url === "/about") {
    res.end("This is a food delivery app that connects hungry customers with local restaurants");
  } else if (req.url === "/contact") {
    res.end("Contact us at: support@myapp.com");
  }else {
    res.end("Page not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
