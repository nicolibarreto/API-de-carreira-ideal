const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Career Match API",
    version: "1.0.0",
    description: "API para descobrir a carreira mais aderente ao perfil da pessoa e gerar um roadmap inicial."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local"
    }
  ],
  tags: [
    {
      name: "Health",
      description: "Status da aplicacao"
    },
    {
      name: "Career",
      description: "Recomendacao de carreira e roteiro"
    }
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Verifica se a API esta online",
        responses: {
          200: {
            description: "API online",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    service: { type: "string", example: "career-roadmap-api" },
                    timestamp: { type: "string", format: "date-time" }
                  }
                }
              }
            }
          }
        }
      }
    },
    "/api/career-match": {
      post: {
        tags: ["Career"],
        summary: "Recomenda a melhor carreira com base no perfil",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/ProfileInput"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Carreira recomendada com plano de acao",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CareerMatchResponse"
                }
              }
            }
          },
          400: {
            description: "Erro de validacao",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    },
    "/api/roadmap": {
      post: {
        tags: ["Career"],
        summary: "Gera um roteiro inicial com base no perfil",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/ProfileInput"
              }
            }
          }
        },
        responses: {
          200: {
            description: "Roadmap gerado",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/RoadmapResponse"
                }
              }
            }
          },
          400: {
            description: "Erro de validacao",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      ProfileInput: {
        type: "object",
        properties: {
          name: { type: "string", example: "Nicoli" },
          currentRole: { type: "string", example: "Estudante" },
          experienceLevel: { type: "string", example: "iniciante" },
          skills: {
            type: "array",
            items: { type: "string" },
            example: ["HTML", "CSS", "comunicacao"]
          },
          interests: {
            type: "array",
            items: { type: "string" },
            example: ["design", "interfaces", "usuarios"]
          },
          preferences: {
            type: "array",
            items: { type: "string" },
            example: ["criativo", "colaborativo", "visual"]
          },
          goals: {
            type: "array",
            items: { type: "string" },
            example: ["trabalhar com produtos digitais"]
          },
          weeklyHours: { type: "number", example: 8 }
        }
      },
      ProfileSummary: {
        type: "object",
        properties: {
          name: { type: "string" },
          currentRole: { type: "string" },
          experienceLevel: { type: "string" },
          weeklyHours: { type: "number" },
          skills: { type: "array", items: { type: "string" } },
          interests: { type: "array", items: { type: "string" } },
          preferences: { type: "array", items: { type: "string" } },
          goals: { type: "array", items: { type: "string" } }
        }
      },
      CareerResult: {
        type: "object",
        properties: {
          title: { type: "string" },
          compatibilityScore: { type: "number" },
          description: { type: "string" },
          whyItFits: { type: "array", items: { type: "string" } }
        }
      },
      RecommendedCareer: {
        allOf: [
          { $ref: "#/components/schemas/CareerResult" },
          {
            type: "object",
            properties: {
              idealFor: { type: "array", items: { type: "string" } },
              missingSkills: { type: "array", items: { type: "string" } },
              nextProjects: { type: "array", items: { type: "string" } },
              learningResources: { type: "array", items: { type: "string" } }
            }
          }
        ]
      },
      ActionPlanStep: {
        type: "object",
        properties: {
          phase: { type: "string" },
          timeline: { type: "string" },
          goal: { type: "string" },
          actions: { type: "array", items: { type: "string" } }
        }
      },
      CareerMatchResponse: {
        type: "object",
        properties: {
          profileSummary: { $ref: "#/components/schemas/ProfileSummary" },
          recommendedCareer: { $ref: "#/components/schemas/RecommendedCareer" },
          alternativeCareer: { $ref: "#/components/schemas/CareerResult" },
          actionPlan: {
            type: "array",
            items: { $ref: "#/components/schemas/ActionPlanStep" }
          },
          coachMessage: { type: "string" }
        }
      },
      RoadmapResponse: {
        type: "object",
        properties: {
          profileSummary: { $ref: "#/components/schemas/ProfileSummary" },
          diagnosis: {
            type: "object",
            properties: {
              strengths: { type: "array", items: { type: "string" } },
              motivators: { type: "array", items: { type: "string" } },
              workStyle: { type: "array", items: { type: "string" } }
            }
          },
          roadmap: {
            type: "array",
            items: { $ref: "#/components/schemas/ActionPlanStep" }
          },
          recommendedCareer: { $ref: "#/components/schemas/RecommendedCareer" },
          alternativeCareer: { $ref: "#/components/schemas/CareerResult" },
          nextStep: { type: "string" },
          coachMessage: { type: "string" }
        }
      },
      ErrorResponse: {
        type: "object",
        properties: {
          error: { type: "string" }
        }
      }
    }
  }
};

module.exports = {
  swaggerSpec
};
