
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 4000;

const MONGO_URI = process.env.MONGO_URI;

const client = new MongoClient(MONGO_URI);

let usersCollection;

async function startServer() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully");

    const db = client.db("mydb");
    usersCollection = db.collection("users");

    app.get("/", (req, res) => {
      res.json({
        message: "Backend is running!",
        version:"v2"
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

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
}

startServer();
