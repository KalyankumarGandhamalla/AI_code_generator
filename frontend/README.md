# ⚡ Mini AI Code Generator

This is a full-stack project with a **React frontend** and a **Node.js + Express backend** that uses the OpenAI API to generate code based on prompts.

---

## 🚀 Features

* Enter a prompt and generate AI-powered code.
* Toggle between **dark** 🌙 and **light** ☀️ themes.
* Copy generated code with one click.
* Loading spinner animation while generating.

---

## 🛠️ Requirements

* [Node.js](https://nodejs.org/) (v16+ recommended)
* An [OpenAI API Key](https://platform.openai.com/)

---

## 📦 Installation & Setup

### 1. Clone or Download

Download the project zip from Google Drive and extract it.
Project structure:

```
backend/
frontend/
```

---

### 2. Backend Setup

1. Open a terminal inside the `backend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add your OpenAI key:

   ```
   OPENAI_API_KEY=your_api_key_here
   ```
4. Start the backend server:

   ```bash
   npm start
   ```

   By default, it runs on **[http://localhost:5000](http://localhost:5000)**

---

### 3. Frontend Setup

1. Open another terminal inside the `frontend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the frontend:

   ```bash
   npm start
   ```

   By default, it runs on **[http://localhost:3000](http://localhost:3000)**

---

## 📡 How It Works

* The frontend (`React`) sends your prompt to the backend (`Express`).
* The backend calls the **OpenAI API** with your API key.
* The generated explanation + code is sent back and displayed.

---

## 📝 Notes

* Make sure **both backend and frontend servers** are running at the same time.
* If you want to deploy this project (so others don’t need two servers), you can merge frontend into backend. (See `build` section in React docs).

---

## 👨‍💻 Built With

* React.js
* Node.js
* Express.js
* OpenAI API

---

Enjoy coding ⚡
