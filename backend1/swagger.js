// swagger.js
const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "FitnessGO - Mealplan API", 
      version: "1.0.0",
      description: "API documentation for FitnessGO user endpoints",
    },
    servers: [
      {
        url: "http://194.94.204.12:10062",  
         description: "MealPlan API Server"
      },
    ],
     
  },
  apis: ["./routes/*.js"], 
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
