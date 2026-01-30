const API_BASE_URL = "http://localhost:8080/api";

export async function submitEvaluation(payload: {
  conceptName: string;
  initialExplanation: string;
  userConfidence: number;
  answers: any[];
}) {
  const res = await fetch(`${API_BASE_URL}/evaluate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`Backend error: ${res.status}`);
  }

  return res.json();
}
