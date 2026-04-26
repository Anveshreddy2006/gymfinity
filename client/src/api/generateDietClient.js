const API_BASE = (
  process.env.REACT_APP_API_BASE || "http://localhost:3001"
).replace(/\/$/, "");

export async function generateDietPlan(requirements) {
  const resp = await fetch(`${API_BASE}/api/generateDiet`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requirements),
  });

  if (!resp.ok) {
    throw new Error("Failed to generate diet plan");
  }

  return resp.json();
}
