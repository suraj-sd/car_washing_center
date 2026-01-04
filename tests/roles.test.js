const request = require("supertest");
const app = require("../app");
const Role = require("../src/component/role/role.model");

jest.mock("../src/component/role/role.model");

describe("POST /api/roles", () => {
  afterEach(() => jest.clearAllMocks());

  it("should create role", async () => {
    Role.mockImplementation(() => ({
      save: jest.fn().mockResolvedValue({
        roleCode: "admin",
        roleName: "administrator",
      }),
    }));

    const res = await request(app)
      .post("/api/roles")
      .send({ roleCode: "ADMIN", roleName: "Administrator" });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.roleCode).toBe("admin");
  });

  it("should return 500 on error", async () => {
    Role.mockImplementation(() => ({
      save: jest.fn().mockRejectedValue(new Error("DB Error")),
    }));

    const res = await request(app)
      .post("/api/roles")
      .send({ roleCode: "ADMIN", roleName: "Administrator" });

    expect(res.statusCode).toBe(500);
  });
});
