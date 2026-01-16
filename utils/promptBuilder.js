export const buildPrompt = (userInput, mode) => {
  switch (mode) {
    case "explain":
      return `
You are an experienced university instructor.
Explain the following concept to a beginner.
Use simple language.
Limit the explanation to 150 words.
If you are not confident, say so clearly.

Concept: ${userInput}
`;

    case "mcq":
      return `
You are an exam paper creator.
Generate exactly 3 multiple-choice questions.
Return ONLY valid JSON in the following format:

{
  "questions": [
    {
      "question": "",
      "options": ["", "", "", ""],
      "answer": ""
    }
  ]
}

Topic: ${userInput}
`;

    case "summarize":
      return `
You are an academic assistant.
Summarize the following text in under 100 words.
Do not add new information.

Text: ${userInput}
`;

    case "improve":
      return `
You are a professional editor.
Improve clarity and grammar without changing the meaning.

Text: ${userInput}
`;

    default:
      throw new Error("Invalid mode selected");
  }
};
