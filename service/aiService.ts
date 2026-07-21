interface GenerateQuestionOptions {
  gradeGroup: "class_1_3" | "class_4_5" | "class_6_8";
  count?: number;
}

export async function generateQuestions({
  gradeGroup,
  count = 20,
}: GenerateQuestionOptions) {
  try {
    const response = await fetch("/api/generate-questions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        gradeGroup,
        count,
      }),
    });

    if (!response.ok) {
  const errorData = await response.json();

  console.error("API Error:", errorData);

  throw new Error(
    errorData.error || "Failed to generate questions"
  );
}

    const data = await response.json();

    return data.questions;

  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
}