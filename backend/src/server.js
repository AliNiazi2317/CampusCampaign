
require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/database");

// Load models and relationships
require("./models");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();

    console.log("MySQL Database Connected Successfully!");

    // Create database tables
    await sequelize.sync();

    console.log("All Database Tables Created Successfully!");

    // Start Express server
    app.listen(PORT, () => {
      console.log(`Campus Campaign API running on port ${PORT}`);
    });

  } catch (error) {
    console.error("\nDatabase Setup Failed:");
    console.error("Error Name:", error.name);
    console.error("Error Message:", error.message);
    console.error("Original Database Error:", error.original);
    console.error("Error Stack:", error.stack);

    process.exit(1);
  }
};

startServer();
