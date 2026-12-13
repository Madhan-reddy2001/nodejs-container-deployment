const { MongoClient } = require("mongodb");
const { createApp } = require("./app");

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

const client = new MongoClient(MONGO_URI);

async function startServer() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully");

    const db = client.db("mydb");
    const usersCollection = db.collection("users");

    // Create Express application
    const app = createApp(usersCollection);

    // Start HTTP server
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
}

startServer();
