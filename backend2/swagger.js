const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "FitnessGO – User API",
      version: "1.0.0",
      description: "API documentation for user registration, login, and profile management",
    },
    servers: [
      {
         url: "http://194.94.204.12:10063",
        description: "User API Server",
      },
    ],
    
  },
  apis: ["./controllers/*.js"], 
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
