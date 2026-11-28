import dotenv from "dotenv";
import {createAgent} from "langchain";

dotenv.config();

async function main() {
console.log("Creating your first LangChain agent...\n");
    const agent = createAgent({
        model: "google-genai:gemini-flash-lite-latest",
    });

    const response = await agent.invoke({
        messages: [
            {
                role: "user",
                content: "Write a poem about the sea."
            },
        ],
    });

    const finalResponse = response.messages.at(-1);
    console.log("Agent response:", finalResponse?.content);

}

main().catch(console.error);