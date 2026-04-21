const { PORT } = require("./config/env");
const { createServer } = require("./app");

const server = createServer();

server.listen(PORT, () => {
  console.log(`Career Roadmap API executando na porta ${PORT}`);
});
