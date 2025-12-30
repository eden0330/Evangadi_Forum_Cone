const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateAnswer(questionText) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Answer clearly and directly." },
      { role: "user", content: questionText },
    ],
  });

  return response.choices[0].message.content;
}

module.exports = { generateAnswer };
