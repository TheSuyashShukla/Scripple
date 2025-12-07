# AI Script Generator

A full-stack AI-powered script generation application built with React, Node.js, and OpenAI.

## Features

- **AI Script Generation**: Generate scripts for YouTube, Ads, Movies, and more.
- **Customization**: Choose Tone, Length, Language, and Template.
- **Script Revision**: Improve, Shorten, or Expand scripts instantly.
- **Authentication**: Secure Register/Login with JWT.
- **Dashboard**: Save and manage your favorite scripts.
- **Export**: Download scripts as PDF or TXT.
- **Premium UI**: Modern, responsive dark mode design with glassmorphism.

## Prerequisites

- Node.js (v16+)
- MongoDB (running locally or URI)
- OpenAI API Key

## Installation

### 1. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-script-generator
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key_here
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

You need to run the backend and frontend in separate terminals.

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Tech Stack
- **Frontend**: React (Vite), Axios, Plain CSS (Variables & HSL)
- **Backend**: Express, Mongoose, JWT, OpenAI API
