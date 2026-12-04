# 🛡️ Hirely – Fake Job Posting Detection System

\<p align="center">   \<strong>🔍 Detect Fake Jobs. 💼 Find Safer Opportunities.\</strong> \</p>

\<p align="center">   An AI-powered platform designed to identify fraudulent job postings using Machine Learning and intelligent risk analysis. \</p>

\<p align="center">   ![Python]\([https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white](https://img.shields.io/badge/Python-3776AB?style=for-the-badge\&logo=python\&logoColor=white))   ![FastAPI]\([https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge\&logo=fastapi\&logoColor=white))   ![React]\([https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB))   ![Machine Learning]\([https://img.shields.io/badge/Machine%20Learning-8A2BE2?style=for-the-badge](https://img.shields.io/badge/Machine%20Learning-8A2BE2?style=for-the-badge))   ![Chrome Extension]\([https://img.shields.io/badge/Chrome%20Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white](https://img.shields.io/badge/Chrome%20Extension-4285F4?style=for-the-badge\&logo=googlechrome\&logoColor=white)) \</p>

---

## ✨ About Hirely

Job scams are becoming increasingly common, making it difficult for job seekers to distinguish genuine opportunities from fraudulent ones.

**Hirely** aims to make job searching safer by analyzing job descriptions, identifying suspicious patterns, and generating an AI-based risk assessment.

With its integrated Chrome browser extension, users can analyze job postings directly while browsing.

## 🚀 Key Features

- 🔎 **Smart Job Analysis** – Analyzes job descriptions to identify potentially fraudulent postings.
- 🤖 **Machine Learning Detection** – Uses Logistic Regression, Linear SVM, and Random Forest.
- 📊 **Risk Score** – Generates a risk score from 0–100.
- 🚦 **Three-Level Classification** – Categorizes results as Legitimate, Suspicious, or Fraudulent.
- 🧠 **Suspicious Factor Detection** – Highlights words and patterns associated with fraudulent postings.
- 🌐 **Chrome Extension** – Analyze job postings directly from supported job websites.
- 🔐 **User Authentication** – Provides login and signup functionality.

## 🧰 Tech Stack

| Category          | Technologies                                   |
| ----------------- | ---------------------------------------------- |
| Backend           | Python, FastAPI                                |
| Frontend          | React, JavaScript, Vite                        |
| Machine Learning  | Scikit-learn, TF-IDF                           |
| ML Algorithms     | Logistic Regression, Linear SVM, Random Forest |
| Database          | SQLite, SQLAlchemy                             |
| Browser Extension | Chrome Extension Manifest V3                   |

## 🧠 How It Works

1. 📥 Extracts job posting information from the webpage.
2. 🧹 Cleans and preprocesses the job description.
3. 🤖 Analyzes the content using trained ML models.
4. ⚠️ Identifies suspicious words and patterns.
5. 📊 Calculates the final risk score.
6. ✅ Displays the prediction and analysis results.

## 📂 Project Structure

- `backend/` – FastAPI application, database and ML modules.
- `backend/fake_job_ml/` – Dataset, model training, prediction and trained models.
- `fake-job-extension-frontend/` – React application and Chrome extension.

## ⚙️ Getting Started

### 1. Backend Setup

```bash
py -3.12 -m venv backend/venv
backend\venv\Scripts\activate
pip install -r backend/fake_job_ml/requirements.txt
pip install fastapi "uvicorn[standard]" sqlalchemy
uvicorn backend.main:app --reload
```

API documentation: `http://127.0.0.1:8000/docs`

### 2. Frontend Build

Open a new terminal:

```bash
cd fake-job-extension-frontend
npm install
npm run build
```

### 3. Install Chrome Extension

1. Open `chrome://extensions/` in Google Chrome.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select `fake-job-extension-frontend/dist`.
5. Open a job posting and launch the Hirely extension.

## 🎯 Project Goal

To help job seekers make more informed decisions by using AI and Machine Learning to identify potentially fraudulent job opportunities.

---

\<p align="center">
&#x20; 💙 \<strong>Hirely – Making Job Hunting Smarter and Safer!\</strong> 💙
\</p>
