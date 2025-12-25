# CodeStorm 2026 - Hackathon Event Website

A premium, full-stack MERN application for managing hackathon events, built with a focus on modern UI/UX, glassmorphism, and smooth animations.

## 🚀 Prerequisites

Before running the project, make sure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (Local instance installed and running, or a MongoDB Atlas URI)

## 🛠️ Project Structure

- **server/**: Node.js + Express + MongoDB Backend
- **client/**: React + Vite + Tailwind CSS Frontend

## 🏁 How to Run Locally

### 1. Start the Backend (Server)

OPEN A TERMINAL and navigate to the `server` folder:

```bash
cd server
```

Install dependencies (first time only):
```bash
npm install
```

Start the server:
```bash
npm start
```
*The server will run on `http://localhost:5000`*

### 2. Start the Frontend (Client)

OPEN A NEW TERMINAL and navigate to the `client` folder:

```bash
cd client
```

Install dependencies (first time only):
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
*The client will run on `http://localhost:5173`*

## 🌐 Application URL

Once both terminals are running, open your browser and go to:
**http://localhost:5173**

## ✨ Features

- **Home Page**: Premium animations, hero section.
- **Registration**: Full form with validation.
- **Idea Submission**: Detailed submission form.
- **Backend**: Complete REST API for handling data.

## 🔧 Environment Variables

### Server (`server/.env`)
```
MONGO_URI=mongodb://127.0.0.1:27017/hackathon_nrcm
PORT=5000
JWT_SECRET=your_secret_key
```
