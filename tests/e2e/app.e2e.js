const { test, expect } = require("@playwright/test");

test("flujo E2E básico", async ({ request }) => {
  const res = await request.post("http://localhost:3000/items", {
    data: { nombre: "Guantes", stock: 10 }
  });
  expect(res.ok()).toBeTruthy();
});
