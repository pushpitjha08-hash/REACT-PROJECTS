import { GoogleGenAI } from '@google/genai';
import type { Interactions } from '@google/genai';

const ai = new GoogleGenAI({
    apiKey: process.env['AQ.Ab8RN6KJVbq0w_VJ39IMb26537YjOcDJFRjt1fN2Mi6CGUVvBw'], 
});

const tools: Interactions.Tool[] = [ 
    {
        type: 'google_search',
    },
];

const generationConfig = {
    temperature: 1,
    max_output_tokens: 65536,
    topP: 0.95,
    thinkingLevel: 'high',
};

async function main() {
    const interaction = await ai.interactions.create({
        model: 'models/gemini-3-flash-preview',
        input: '',
        tools: tools,
        generation_config: generationConfig,
    });

    console.log(interaction.steps?.at(-1));
}

main();






