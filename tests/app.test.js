const request = require("supertest");
const { createApp } = require("../app");

const mockUsersCollection = {
  insertOne: jest.fn(),
  find: jest.fn(),
};

const app = createApp(mockUsersCollection);

describe("GET / API", () => {
  test("should return backend running message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);

    expect(response.body).toEqual({
      message: "Backend is running!",
      version: "v2",
    });
  });
});

describe("POST /users API", () => {
  test("should create a user successfully", async () => {
    mockUsersCollection.insertOne.mockResolvedValue({
      insertedId: "12345",
    });

    const response = await request(app)
      .post("/users")
      .send({
        name: "Madhan",
        email: "madhan@example.com",
      });

    expect(response.statusCode).toBe(201);

    expect(response.body.message).toBe(
      "User created successfully"
    );

    expect(mockUsersCollection.insertOne).toHaveBeenCalledWith({
      name: "Madhan",
      email: "madhan@example.com",
    });
  });

  test("should return 400 when user details are missing", async () => {
    const response = await request(app)
      .post("/users")
      .send({
        name: "Madhan",
      });

    expect(response.statusCode).toBe(400);

    expect(response.body.message).toBe(
      "Name and email are required"
    );
  });
});
describe("GET /users API", () => {
  test("should return all users successfully", async () => {
    const mockUsers = [
      {
        _id: "123",
        name: "Madhan",
        email: "madhan@example.com",
      },
      {
        _id: "456",
        name: "Rahul",
        email: "rahul@example.com",
      },
    ];

    mockUsersCollection.find.mockReturnValue({
      toArray: jest.fn().mockResolvedValue(mockUsers),
    });

    const response = await request(app).get("/users");

    expect(response.statusCode).toBe(200);

    expect(response.body).toEqual(mockUsers);

    expect(mockUsersCollection.find).toHaveBeenCalled();
  });
});
