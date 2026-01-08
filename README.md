# LangChain Playground

This is my pet project to learn and experiment with [LangChain](https://js.langchain.com/) in a **TypeScript** context.

## Motivation

I've created this repository as a playground to better understand how LangChain orchestrates LLMs, "tools", and agent workflows. This is meant both as a learning resource for myself and maybe as inspiration for others tinkering with LLM + TypeScript ecosystems.

## What is a "Tool" in LangChain?

A **tool** in LangChain is a callable function or resource that the agent (the LLM) can use to accomplish tasks that require external capabilities or domain-specific logic. Tools help LLMs overcome their knowledge or ability limitations by:

- Executing code or calculations (e.g., math, API calls)
- Performing lookups or searches (e.g., web search, rule-based databases)
- Interfacing with the outside world

In effect, tools turn the language model into a more practical assistant by letting it *do things*—not just *talk about things*.

### Internal vs. External Tools (in this project)

- **Internal Tool:** This is a tool where all the logic is self-contained within our codebase.  
  **Example:** The `multiply` tool lets the agent multiply two numbers. The actual multiplication happens right in our TypeScript code.

- **External Tool:** This is a tool that interacts with an outside service or "real world" API.  
  **Example:** The `DuckDuckGoSearch` tool, which lets the agent search the internet using DuckDuckGo (no API key needed for this one).

## Features

- Learn how to register and use tools (both internal and external)
- See how an agent can chain tools to solve a user's request
- Try out your own tools or swap model providers

## Example

Here’s what an agent interaction looks like:

```
User: Multiply 6 by 7, then search for the significance of that result.
Agent: (1) Uses the "multiply" tool to get 42. (2) Uses DuckDuckGo search to look up "the significance of 42" and returns a summary.
```

## Getting Started

### Prerequisites

- Node.js >= 18
- `npm` or `yarn`

### Quick Start

Clone the repo, then run:

```
npm install
npm start
```

Experiment with the logic in `index.ts`. You can add your own tools or tweak the agent’s prompt and capabilities!

## Learning Resources

- [LangChain TypeScript Docs](https://js.langchain.com/docs/)
- [LangChain Examples](https://github.com/langchain-ai/langchainjs)

---

*Feel free to fork this or open an issue if you have questions!*
