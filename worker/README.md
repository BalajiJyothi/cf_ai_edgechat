# cf_ai_edgechat

An AI-powered edge chat application built using Cloudflare Workers AI.  
This project demonstrates how large language models can be deployed at the edge with low latency, persistent memory, and a simple user-facing interface.

---

## 🚀 Project Overview

`cf_ai_edgechat` is a lightweight AI chat application that runs entirely on Cloudflare’s edge infrastructure. It allows users to interact with an LLM through a web-based chat interface while maintaining conversation state across messages.

The application is designed to showcase:
- Edge-first AI inference
- Stateless compute with stateful memory
- Simple coordination between frontend and backend
- Practical use of Cloudflare Workers AI

---

## 🧠 Architecture

The application consists of four main components:

### 1. LLM (Workers AI)
- Uses **Llama 3.3** via **Cloudflare Workers AI**
- Handles natural language generation and responses
- Invoked directly from the Worker runtime

### 2. Workflow / Coordination
- Implemented using **Cloudflare Workers**
- The Worker acts as the API layer:
  - Receives user input
  - Retrieves conversation memory
  - Sends context + prompt to the LLM
  - Returns the response to the client

### 3. User Interface
- Built with **HTML, CSS, and JavaScript**
- Simple chat UI hosted via **Cloudflare Pages**
- Sends user messages to the Worker using `fetch()`

### 4. Memory / State
- Conversation history stored using an in-memory state abstraction
- Demonstrates how state can be preserved across user interactions
- Can be extended to Durable Objects or KV for persistence

---

## 🗂️ Project Structure

