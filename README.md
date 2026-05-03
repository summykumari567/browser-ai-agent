# 🤖 Browser AI Agent (Web Automation)

An AI-powered browser automation agent that controls a real browser using natural language.

Built with:

* Playwright
* Node.js
* OpenAI (GPT-4o)

---

## 🚀 Features

* Convert natural language → browser actions
* Automates:

  * Clicking
  * Typing
  * Navigation
* Easy to extend

---

## 📁 Project Structure

```
browser-ai-agent/
│
├── src/
│   ├── agent/
│   │   ├── browser.js
│   │   ├── actions.js
│   │   └── planner.js
│   │
│   ├── services/
│   │   └── openai.js
│   │
│   ├── utils/
│   │   └── logger.js
│   │
│   └── index.js
│
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation

```bash
git clone https://github.com/YOUR-USERNAME/browser-ai-agent.git
cd browser-ai-agent
npm install
```

---

## 🔐 Setup Environment

Create `.env` file:

```
OPENAI_API_KEY=your_api_key_here
```

---

## ▶️ Run Project

```bash
npm start
```

---

## 🧠 Example Task

```
Go to google.com and search for Playwright
```

---

## 💡 Real Use Cases

* Auto fill forms
* Scrape data from websites
* Automate repetitive browser tasks

---

## 🛠 Tech Stack

* Node.js
* Playwright
* OpenAI API

---

## 📌 Future Improvements

* Vision-based automation (see screen)
* Error handling & retries
* Chrome extension version
* UI dashboard

---

## 👩‍💻 Author

Summy

---
