const { generateCareerRecommendation, generateCareerRoadmap } = require("../services/careerService");
const { swaggerSpec } = require("../docs/swaggerSpec");
const { renderSwaggerHtml } = require("../docs/swaggerUi");
const { parseBody, sendHtml, sendJson } = require("../utils/http");
const { validateProfile } = require("../validators/profileValidator");

async function handleCareerMatch(request, response) {
  try {
    const body = await parseBody(request);
    const validationError = validateProfile(body);

    if (validationError) {
      sendJson(response, 400, { error: validationError });
      return;
    }

    const recommendation = generateCareerRecommendation(body);
    sendJson(response, 200, recommendation);
  } catch (error) {
    sendJson(response, 400, { error: error.message });
  }
}

async function handleRoadmap(request, response) {
  try {
    const body = await parseBody(request);
    const validationError = validateProfile(body);

    if (validationError) {
      sendJson(response, 400, { error: validationError });
      return;
    }

    const roadmap = generateCareerRoadmap(body);
    sendJson(response, 200, roadmap);
  } catch (error) {
    sendJson(response, 400, { error: error.message });
  }
}

function handleHealth(_request, response) {
  sendJson(response, 200, {
    status: "ok",
    service: "career-roadmap-api",
    timestamp: new Date().toISOString()
  });
}

function handleSwaggerSpec(_request, response) {
  sendJson(response, 200, swaggerSpec);
}

function handleSwaggerUi(_request, response) {
  sendHtml(response, 200, renderSwaggerHtml());
}

function handleNotFound(_request, response) {
  sendJson(response, 404, {
    error: "Rota nao encontrada.",
    availableRoutes: [
      "GET /health",
      "GET /docs",
      "GET /docs/swagger.json",
      "POST /api/career-match",
      "POST /api/roadmap"
    ]
  });
}

module.exports = {
  handleCareerMatch,
  handleRoadmap,
  handleHealth,
  handleSwaggerSpec,
  handleSwaggerUi,
  handleNotFound
};
