
import dotenv from "dotenv";
import { createAgent } from "langchain";

dotenv.config();

async function main() {

    console.log("Creating LangChain agent...\n");

    const agent = createAgent({
        model: "google-genai:gemini-flash-lite-latest",

        systemPrompt: `
            You are a software testing assistant.
            Explain concepts clearly with practical examples.
        `
    });

    const input = {
        messages: [
            {
                role: "user",
                content: "Explain the future of automation testing in 4 bullet points compared to manual testing."
            }
        ]
    };

    // 1. INVOKE

    console.log("========== INVOKE ==========\n");

    const response = await agent.invoke(input);

    console.log(
        response.messages.at(-1)?.content
    );

    // 2. STREAM

    console.log("\n========== STREAM ==========\n");

    const stream = await agent.stream(
        input,
        {
            streamMode: "messages"
        }
    );

    for await (const [token, metadata] of stream) {

        if (token.text) {
            process.stdout.write(token.text);
        }

    }

    console.log("\n\nStreaming completed!");

}

main().catch((error) => {
    console.error("Error:", error);
    process.exitCode = 1;
});
