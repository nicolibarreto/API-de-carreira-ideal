const {
  handleCareerMatch,
  handleRoadmap,
  handleHealth,
  handleSwaggerSpec,
  handleSwaggerUi,
  handleNotFound
} = require("../controllers/careerController");

async function handleRoutes(request, response) {
  const { method, url } = request;

  if (method === "GET" && url === "/health") {
    handleHealth(request, response);
    return;
  }

  if (method === "GET" && url === "/docs") {
    handleSwaggerUi(request, response);
    return;
  }

  if (method === "GET" && url === "/docs/swagger.json") {
    handleSwaggerSpec(request, response);
    return;
  }

  if (method === "POST" && url === "/api/career-match") {
    await handleCareerMatch(request, response);
    return;
  }

  if (method === "POST" && url === "/api/roadmap") {
    await handleRoadmap(request, response);
    return;
  }

  handleNotFound(request, response);
}

module.exports = {
  handleRoutes
};
