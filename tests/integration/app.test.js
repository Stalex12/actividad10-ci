const request = require("supertest");
const app = require("../../src/app");

test("crear y listar items", async () => {
  await request(app)
    .post("/items")
    .send({ nombre: "Alcohol", stock: 3 });

  const res = await request(app).get("/items");
  expect(res.body.length).toBeGreaterThan(0);
});
