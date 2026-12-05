import express from "express";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

const app = express();
app.use(express.json());

const isNumberLike = (value: unknown): boolean =>
  (typeof value === "number" || typeof value === "string") &&
  value !== "" &&
  !isNaN(Number(value));

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req, res) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);

  if (
    !req.query.height ||
    !req.query.weight ||
    isNaN(height) ||
    isNaN(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    res.status(400).json({ error: "malformatted parameters" });
    return;
  }

  res.json({
    weight,
    height,
    bmi: calculateBmi(height, weight),
  });
});

app.post("/exercises", (req, res) => {
  const body: unknown = req.body;

  if (
    !body ||
    typeof body !== "object" ||
    !("daily_exercises" in body) ||
    !("target" in body)
  ) {
    res.status(400).json({ error: "parameters missing" });
    return;
  }

  const { daily_exercises, target } = body;

  if (
    !Array.isArray(daily_exercises) ||
    daily_exercises.length === 0 ||
    !daily_exercises.every(isNumberLike) ||
    !isNumberLike(target)
  ) {
    res.status(400).json({ error: "malformatted parameters" });
    return;
  }

  const result = calculateExercises(
    daily_exercises.map(Number),
    Number(target),
  );
  res.json(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
