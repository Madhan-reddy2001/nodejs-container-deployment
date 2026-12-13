const express = require("express");

function createApp(usersCollection) {
  const app = express();

  app.use(express.json());

  // Health check
  app.get("/", (req, res) => {
    res.json({
      message: "Backend is running!",
      version: "v2",
    });
  });

  // Create user
  app.post("/users", async (req, res) => {
    try {
      const { name, email } = req.body;

      if (!name || !email) {
        return res.status(400).json({
          message: "Name and email are required",
        });
      }

      const result = await usersCollection.insertOne({
        name,
        email,
      });

      res.status(201).json({
        message: "User created successfully",
        userId: result.insertedId,
      });
    } catch (error) {
      res.status(500).json({
        message: "Failed to create user",
      });
    }
  });

  // Get all users
  app.get("/users", async (req, res) => {
    try {
      const users = await usersCollection.find().toArray();
      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch users",
      });
    }
  });

  return app;
}

module.exports = { createApp };
