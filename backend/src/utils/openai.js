const OpenAI = require('openai');
const dotenv = require('dotenv');

dotenv.config();

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
});

const generateScript = async ({ description, tone, length, language, template }) => {
    try {
        const prompt = `You are an expert scriptwriter. Generate a ${length} script in ${language} using ${tone} tone. Use the template: ${template}
User Description: ${description}

FORMATTING RULES:
1. Use Markdown for structure.
2. Use "###" for Scene Headings (e.g. ### INT. ROOM - DAY).
3. Use "**" for Character Names (e.g. **JOHN**).
4. Use "-" for bullet points if listing items.
5. Use italics "*" for parenthetical directions.
6. Make it look clean and structured.`;

        const response = await openai.chat.completions.create({
            model: "openai/gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a professional scriptwriter." },
                { role: "user", content: prompt }
            ],
            max_tokens: length === 'Short' ? 500 : length === 'Medium' ? 1000 : 2000,
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("OpenAI API Error:", error);
        throw new Error("Failed to generate script from OpenAI.");
    }
};

module.exports = { generateScript };
