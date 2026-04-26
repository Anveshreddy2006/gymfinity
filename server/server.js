import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

console.log("RUNNING ROOT SERVER.JS");
console.log("Node:", process.version);

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT_SERVER || 3001;

const mealTemplates = {
  breakfast: [
    "Oats + milk + banana + whey",
    "Paneer bhurji + 2 chapati + curd",
    "Moong chilla + peanut chutney",
    "Egg omelette (or tofu) + toast + fruit",
    "Poha + sprouts + boiled eggs (or soy chunks)",
    "Idli + sambar + curd",
    "Greek yogurt bowl + nuts + muesli",
  ],
  snack1: [
    "Fruit + whey shake",
    "Buttermilk + roasted chana",
    "Coconut water + peanuts",
    "Apple + peanut butter",
    "Curd + seeds",
    "Banana + almonds",
    "Protein smoothie",
  ],
  lunch: [
    "Brown rice + dal + chicken breast (or paneer) + salad",
    "Chapati + rajma + curd + salad",
    "Quinoa + chole + mixed vegetables",
    "Rice + fish curry (or soy curry) + cucumber salad",
    "Chapati + egg curry (or tofu curry) + veggies",
    "Rice + sambar + paneer stir-fry",
    "Millet khichdi + curd + sprouts",
  ],
  snack2: [
    "Pre-workout coffee + banana",
    "Sweet potato + black salt + lemon",
    "Dates + walnuts",
    "Yogurt + granola",
    "Protein bar + water",
    "Fruit chaat + seeds",
    "Corn chaat + lime",
  ],
  dinner: [
    "Grilled chicken (or tofu) + sauteed veggies + chapati",
    "Paneer tikka + salad + soup",
    "Dal + rice + stir-fried vegetables",
    "Egg bhurji (or tofu bhurji) + chapati",
    "Fish (or paneer) + veggies + quinoa",
    "Chicken stew (or soy stew) + roti",
    "Mixed veg + sprouts salad + curd",
  ],
};

function parseNumber(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function getTargets(level, calories, protein, weight) {
  const safeWeight = parseNumber(weight, 70);
  const levelMultiplier =
    level === "Advanced" ? 37 : level === "Intermediate" ? 35 : 33;

  const calorieTarget = parseNumber(
    calories,
    Math.round(safeWeight * levelMultiplier),
  );
  const proteinTarget = parseNumber(protein, Math.round(safeWeight * 2));

  return { calorieTarget, proteinTarget };
}

function getPortionHint(level) {
  if (level === "Advanced")
    return "Use larger carb portions and add 1 extra protein snack.";
  if (level === "Intermediate")
    return "Keep portions moderate and stay consistent across all 7 days.";
  return "Use beginner-friendly portions and focus on meal timing discipline.";
}

function createDietPlan({ level, calories, protein, weight }) {
  const safeLevel = level || "Beginner";
  const { calorieTarget, proteinTarget } = getTargets(
    safeLevel,
    calories,
    protein,
    weight,
  );

  const lines = [
    "WEEKLY DIET PLAN (MANUAL)",
    `Goal: Muscle gain`,
    `Level: ${safeLevel}`,
    `Daily calories target: ${calorieTarget} kcal`,
    `Daily protein target: ${proteinTarget} g`,
    "",
    "Daily hydration: 3.0-4.0 L water",
    "Workout nutrition: Pre-workout carb snack 45-60 min before training, post-workout protein + carb within 60 min.",
    `Portion guidance: ${getPortionHint(safeLevel)}`,
    "",
  ];

  for (let day = 0; day < 7; day += 1) {
    lines.push(`Day ${day + 1}`);
    lines.push(`- Breakfast: ${mealTemplates.breakfast[day]}`);
    lines.push(`- Mid-morning snack: ${mealTemplates.snack1[day]}`);
    lines.push(`- Lunch: ${mealTemplates.lunch[day]}`);
    lines.push(`- Evening snack: ${mealTemplates.snack2[day]}`);
    lines.push(`- Dinner: ${mealTemplates.dinner[day]}`);
    lines.push(
      `- Approx macros: ${Math.round(calorieTarget / 5)} kcal per meal average, ${Math.round(
        proteinTarget / 5,
      )} g protein per meal average`,
    );
    lines.push("");
  }

  return lines.join("\n");
}

function getWorkoutDays(split) {
  if (split === "Bro Split") {
    return [
      "Chest",
      "Back",
      "Shoulders",
      "Legs",
      "Arms",
      "Conditioning + Core",
      "Active Recovery",
    ];
  }

  return [
    "Push",
    "Pull",
    "Legs",
    "Push",
    "Pull",
    "Legs + Core",
    "Active Recovery",
  ];
}

function getExercisePool(location) {
  if (location === "Home") {
    return {
      Push: ["Push-ups", "Pike push-ups", "Chair dips", "Band chest press"],
      Pull: [
        "Band rows",
        "Doorway rows",
        "Reverse snow angels",
        "Band face pulls",
      ],
      Legs: ["Bodyweight squats", "Lunges", "Glute bridges", "Calf raises"],
      Chest: ["Push-ups", "Decline push-ups", "Band fly", "Diamond push-ups"],
      Back: ["Band rows", "Superman hold", "Band pulldown", "Reverse fly"],
      Shoulders: [
        "Pike push-ups",
        "Band lateral raises",
        "Wall handstand hold",
        "Band press",
      ],
      Arms: [
        "Band curls",
        "Chair dips",
        "Close-grip push-ups",
        "Band tricep extension",
      ],
      "Conditioning + Core": [
        "Burpees",
        "Mountain climbers",
        "Plank",
        "Leg raises",
      ],
      "Legs + Core": ["Split squats", "Jump squats", "Plank", "Russian twists"],
      "Active Recovery": [
        "30 min brisk walk",
        "Mobility flow",
        "Light stretching",
        "Breathing drills",
      ],
    };
  }

  return {
    Push: [
      "Barbell bench press",
      "Incline dumbbell press",
      "Overhead press",
      "Triceps pushdown",
    ],
    Pull: ["Lat pulldown", "Barbell row", "Seated cable row", "Face pulls"],
    Legs: ["Back squat", "Romanian deadlift", "Leg press", "Leg curl"],
    Chest: ["Bench press", "Incline press", "Cable fly", "Chest dips"],
    Back: [
      "Deadlift",
      "Lat pulldown",
      "Chest-supported row",
      "Straight-arm pulldown",
    ],
    Shoulders: [
      "Overhead press",
      "Lateral raises",
      "Rear delt fly",
      "Upright row",
    ],
    Arms: ["EZ-bar curls", "Hammer curls", "Skull crushers", "Rope extension"],
    "Conditioning + Core": [
      "Rower intervals",
      "Farmer walks",
      "Cable crunches",
      "Hanging leg raises",
    ],
    "Legs + Core": [
      "Front squat",
      "Walking lunges",
      "Hip thrust",
      "Plank variations",
    ],
    "Active Recovery": [
      "20-30 min incline walk",
      "Mobility routine",
      "Foam rolling",
      "Light stretching",
    ],
  };
}

function getSetRepGuidance(level, dayName) {
  if (dayName === "Active Recovery") {
    return "2-3 easy rounds, keep effort low, focus on blood flow and mobility";
  }

  if (level === "Advanced") {
    return "4-5 sets x 6-10 reps, rest 60-90 sec, last set near technical failure";
  }

  if (level === "Intermediate") {
    return "3-4 sets x 8-12 reps, rest 60-90 sec, controlled tempo";
  }

  return "3 sets x 10-15 reps, rest 60 sec, prioritize form over load";
}

function createWorkoutPlan({ level, split, location }) {
  const safeLevel = level || "Beginner";
  const safeSplit = split || "Push Pull Legs";
  const safeLocation = location || "Gym";

  const days = getWorkoutDays(safeSplit);
  const pool = getExercisePool(safeLocation);

  const lines = [
    "WEEKLY WORKOUT PLAN (MANUAL)",
    `Goal: Muscle gain and progressive overload`,
    `Level: ${safeLevel}`,
    `Split: ${safeSplit}`,
    `Location: ${safeLocation}`,
    "",
    "Warm-up: 8-10 min cardio + dynamic mobility before every session.",
    "Cooldown: 5-8 min light stretching after every session.",
    "",
  ];

  days.forEach((dayName, idx) => {
    const exercises = pool[dayName] || pool["Push"];
    lines.push(`Day ${idx + 1} - ${dayName}`);
    lines.push(`- Main work: ${getSetRepGuidance(safeLevel, dayName)}`);
    exercises.forEach((exercise) => {
      lines.push(`- ${exercise}`);
    });
    lines.push("- Session duration: 60-75 minutes");
    lines.push("");
  });

  lines.push(
    "Progression rule: Increase load 2.5-5% or add 1-2 reps when all sets feel manageable.",
  );
  lines.push(
    "Recovery rule: Sleep 7-9 hours and keep one full low-stress recovery day weekly.",
  );

  return lines.join("\n");
}

// ✅ Optional health check
app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

// ✅ Diet generation endpoint (manual, no Gemini)
app.post("/api/generateDiet", (req, res) => {
  try {
    const payload = req.body || {};
    const plan = createDietPlan({
      level: payload.level,
      calories: payload.calories,
      protein: payload.protein,
      weight: payload.weight,
    });

    res.json({
      dietPlan: plan,
    });
  } catch (err) {
    console.error("Diet generation error:", err);
    res.status(500).json({
      error: "Diet generation failed",
      detail: err.message,
    });
  }
});

app.post("/api/generateWorkout", (req, res) => {
  try {
    const payload = req.body || {};
    const plan = createWorkoutPlan({
      level: payload.level,
      split: payload.split,
      location: payload.location,
    });

    res.json({
      workoutPlan: plan,
    });
  } catch (err) {
    console.error("Workout generation error:", err);
    res.status(500).json({
      error: "Workout generation failed",
      detail: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ API server listening on http://localhost:${PORT}`);
});
