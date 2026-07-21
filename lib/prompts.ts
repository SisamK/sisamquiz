interface QuestionPromptOptions {
  gradeGroup: string;
  subject?: string;
  count: number;
}

export function generateQuestionPrompt({
  gradeGroup,
  subject,
  count,
}: QuestionPromptOptions) {

  return `
Generate ${count} multiple-choice quiz questions.

Target students:
${gradeGroup}

${subject ? `Focus subject: ${subject}` : `
Questions should be mixed from:
- Mathematics
- Science
- Computer
- Nepal History
- Geography
- English
- General Knowledge
`}

Rules:
- Make questions suitable for this grade group.
- Each question must have exactly 4 options.
- Only one option should be correct.
- Return ONLY valid JSON.

JSON format:

[
  {
    "gradeGroup": "${gradeGroup}",
    "subject": "Science",
    "question": "Question text",
    "options": [
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "correctAnswer": 0,
    "explanation": "Short explanation"
  }
]
`;
}