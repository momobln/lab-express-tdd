it("POST /api/tasks should return 400 if title is missing", async () => {
  const invalidTask = { description: "No title here" };

  await request(app)
    .post("/api/tasks")
    .send(invalidTask)
    .expect("Content-Type", /json/)
    .expect(400);
});
