import { createAgent, tool } from "langchain";
import { DuckDuckGoSearch } from "@langchain/community/tools/duckduckgo_search";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config();

const multiplyFn = async ({ firstInt, secondInt }: { firstInt: number; secondInt: number }) => {
    return firstInt * secondInt;
};
const multiplyTool = tool(
    multiplyFn,
    {
        name: "multiply",
        description: "Multiplies two integers together. Use this tool when you need to calculate the product of two numbers.",
        schema: {
            type: "object",
            properties: {
                firstInt: {
                    type: "number",
                    description: "The first integer to multiply",
                },
                secondInt: {
                    type: "number",
                    description: "The second integer to multiply",
                },
            },
            required: ["firstInt", "secondInt"],
        },
    }
);

// Initialize the DuckDuckGo search tool (free, no API key required)
const searchTool = new DuckDuckGoSearch();

// Create the agent with both tools
const agent = createAgent({
    model: "openai:gpt-4o-mini", // Using a more realistic model
    tools: [multiplyTool, searchTool],
    systemPrompt: "You are a helpful assistant that can multiply numbers and search the web for information about numbers.",
});

// Example usage
async function main() {
    try {
        const result = await agent.invoke({
            messages: [{ role: "user", content: "Multiply 6 by 7, then search for the significance of that result" }],
        });
        const tools = result.messages;
        console.log(JSON.stringify(tools, null, 2));
        //console.log(result3.messages[result3.messages.length - 1].content);
    } catch (error) {
        console.error("Error:", error);
    }
}

// Run the main function
main();
