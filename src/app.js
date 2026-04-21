const http = require("http");
const { handleRoutes } = require("./routes/careerRoutes");

function createServer() {
  return http.createServer((request, response) => handleRoutes(request, response));
}

module.exports = {
  createServer
};
