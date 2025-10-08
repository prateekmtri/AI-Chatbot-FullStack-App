# 🤖 AI Chatbot - Full-Stack Mobile Application

A modern, full-stack AI-powered chatbot application built with a React Native frontend and a decoupled backend using a microservices architecture. This project demonstrates a scalable and maintainable system designed for a real-world production environment.

---

## ✨ App Showcase

| Login Screen | Signup Screen | Chat Interface |
| :---: | :---: | :---: |
| ![Login Screen](./assets/login.png) | ![Signup Screen](./assets/signup.png) | ![Chatbot Interface](./assets/chatbot.png) |

---

## 🚀 Core Features

- **Interactive AI Chat:** Real-time, engaging conversations with an AI assistant.
- **Microservices Backend:** A scalable architecture with separate services for authentication and AI logic.
- **Secure Authentication:** Robust user login and signup functionality using JWT.
- **"Engage-First" UX:** A modern user experience where users are prompted to log in only when they try to interact, reducing friction.
- **Professional & Clean UI:** A polished, user-friendly interface designed for a seamless mobile experience.

---

## 🏛️ System Architecture

This project utilizes a **microservices architecture** to separate concerns and leverage the best technology for each specific task. This "polyglot" approach enhances performance, scalability, and maintainability.

- **📱 React Native Frontend:** The mobile client that provides the user interface and interacts with both backend services.
- **🔐 Authentication Service (Node.js & Express):** A dedicated microservice responsible for handling all user registration, login, and JWT token management.
- **🧠 AI Core Service (Python & FastAPI):** A high-performance microservice optimized for processing user queries and generating intelligent responses using LangChain.

---

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| **Frontend** | `React Native` |
| **Authentication Service** | `Node.js`, `Express.js`, `JWT`, `MongoDB` |
| **AI Core Service** | `Python`, `FastAPI`, `LangChain`, `Uvicorn` |

---

## ⚙️ Getting Started

To get a local copy up and running, follow these simple steps.


⚙️ Getting Started
To get a local copy up and running, follow these simple steps.

1. Clone the repository:

git clone [https://github.com/prateekmtri/AI-Chatbot-FullStack-App.git](https://github.com/prateekmtri/AI-Chatbot-FullStack-App.git)
cd AI-Chatbot-FullStack-App

2. Setup & Run Backends:

Navigate to /backend, run npm install and npm start.

Navigate to /fastApi-bck, create a virtual environment, run pip install -r requirements.txt, and start the server with uvicorn main:app --reload.

3. Setup & Run Frontend:

In the root folder, run npm install.

npx react-native run-android