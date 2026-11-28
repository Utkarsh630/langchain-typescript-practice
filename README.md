# LangChain Learning Series — TypeScript

A hands-on series for learning LangChain with TypeScript. This repository will grow feature by feature; this README documents the first agent and will be updated as the series progresses.

## First agent

The first example introduces the basic agent workflow: provide a language model with instructions and a user question, then let it produce a response. It is a starting point for exploring more capable agents and tools in later lessons.

## Requirements

- Node.js (LTS recommended)
- npm
- An API key for the language model provider configured by the example

## Setup

1. Install the project dependencies:

	```bash
	npm install
	```

2. Create a `.env` file in the project root and add the provider key expected by the example. For example:

	```env
	OPENAI_API_KEY=your_api_key_here
	```

	Keep `.env` private; do not commit API keys.

## Run

Run the first agent using the script configured in `package.json` (for example, `npm run dev`). The exact command depends on the project setup.

## Learning roadmap

This README will be expanded as new features are added, such as tools, memory, and more advanced agent workflows.
