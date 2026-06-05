# 🤖 AI Engineering Workflow & Architecture

This document outlines the AI-assisted engineering methodologies used to build the BiztelAI OpsPipeline within the 48-hour timebox. It highlights how AI tools were leveraged not just for code generation, but for architectural decision-making, debugging, and prompt engineering.

## 🛠️ AI Tools Utilized
* **Google Gemini 3.5 Flash:** Used as the core multimodal extraction engine in the production application (replacing legacy OCR pipelines).
* **LLM Coding Assistants (Claude 3.5 Sonnet / Gemini Advanced):** Utilized for architectural blueprinting, rapid boilerplate generation, and deep debugging of environment configurations.

## 🏗️ How AI Was Used During Development

### 1. Architectural Blueprinting
Before writing code, AI was used as a sounding board to design a high-velocity tech stack. By prompting the AI with the assignment constraints, we determined that using **Neon (Serverless Postgres) with a `JSONB` column** would allow the fastest iteration of the AI extraction schema without requiring constant database migrations. We also established that a multimodal LLM could handle both OCR and data validation in a single API call, completely eliminating the need for brittle libraries like Tesseract.

### 2. Iterative Prompt Engineering (The Extraction Engine)
The core of this application is the prompt passed to Gemini 3.5 Flash. This was developed iteratively:
* **Iteration 1 (Basic Extraction):** Asked the model to extract text. *Result:* Unstructured and hard to parse.
* **Iteration 2 (Structured JSON):** Applied `@google/genai` strict `responseSchema` to force a JSON output. *Result:* Reliable data types, but lacked confidence scoring.
* **Iteration 3 (Business Validation):** Added prompt instructions to evaluate the data against factory rules (e.g., Shift must be A/B/C).
* **Iteration 4 (Multi-Row Normalization):** Updated the schema to return an `ARRAY` of rows to handle multi-entry logbooks. Instructed the AI to dynamically translate Roman numeral shift codes (I, II, III) into integers (1, 2, 3) to normalize the dataset before it even hit the Express backend.

### 3. Debugging Workflows
AI was heavily utilized as a pair-programmer to resolve complex, arcane environment setup issues:
* **ESM vs. CommonJS Clashes:** When migrating the Express/TypeScript backend to modern ECMAScript modules, AI quickly identified the need for `"type": "module"`, `"moduleResolution": "NodeNext"`, and the requirement of explicit `.js` extensions in local TS imports.
* **Tailwind v4 vs. shadcn/ui:** When the newest Tailwind update broke the Vite/shadcn scaffolding, AI was used to diagnose the CSS `@import` conflicts and provide a clean downgrade path to Tailwind v3, keeping the project moving within the time constraints.
* **API Versioning:** Diagnosed Google GenAI SDK `404` and `429` errors to map the correct, currently active free-tier production model (`gemini-3.5-flash`).

## 🚀 Areas Where AI Helped Most
* **Rapid UI Prototyping:** Generating the massive boilerplate required for polished React dashboards (Tailwind, shadcn components, Recharts).
* **Deterministic Structured Data:** Using LLMs to enforce strict Zod-like schema validation on unstructured image data.
* **Root-Cause Analysis:** Translating wall-of-text terminal stack traces into actionable single-line configuration fixes.

## 🛑 Areas Requiring Manual Intervention & Product Thinking
While AI accelerated the coding process, human intervention was critical for product-level decisions:
* **The "Data Explorer" Concept:** AI naturally extracted the logbook as a single monolithic record. Manual product instinct intervened to rewrite the backend logic, splitting the AI's array output into individual database rows so factory managers could view a master ledger.
* **Validation Logic Tuning:** Calibrating what constituted an "Exception" vs. a "Review". Manual logic was written into the Express controller to check the AI's confidence scores (<70%) and trigger the yellow warning UI on the frontend.
* **Database Infrastructure:** Manually configuring the Neon connection strings, handling the `-pooler` routing issues, and managing Drizzle ORM pushes to the live cloud database.

---
*Authored by Samarth Patel during the BiztelAI Internship Assignment - June 2026*