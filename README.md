# PhishGuard — Phishing Website Detection using Machine Learning

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue.svg)](https://reactjs.org/)
[![Python ML Integration](https://img.shields.io/badge/ML%20API-Python%20Flask%2FFastAPI-emerald.svg)](https://flask.palletsprojects.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Academic](https://img.shields.io/badge/Academic-RBU%20MCA%20(AI%20%26%20ML)-indigo.svg)](https://www.rknec.edu/)

**PhishGuard** is an end-to-end full-stack cybersecurity web application designed to evaluate website URLs and detect phishing threats in real time. It features a decoupled, production-grade **MERN** (MongoDB, Express, React, Node.js) architecture connected to an external **Python Machine Learning REST microservice**.

> **Important Note for Academic Submission / Viva:**  
> The Machine Learning model is intentionally decoupled from the MERN application. The Node.js backend does **not** hardcode fake predictions or simulate an ML algorithm. Instead, it utilizes an HTTP microservice integration layer (`backend/services/mlService.js`) to call your trained Python model endpoint on port `5000`.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Technologies Used](#technologies-used)
4. [System Architecture](#system-architecture)
5. [Directory Structure](#directory-structure)
6. [Prerequisites](#prerequisites)
7. [Environment Variables](#environment-variables)
8. [Backend Setup (Node.js & Express)](#backend-setup-nodejs--express)
9. [Frontend Setup (React.js & Vite)](#frontend-setup-reactjs--vite)
10. [Connecting Your Python Machine Learning Model](#connecting-your-python-machine-learning-model)
11. [API Endpoints Documentation](#api-endpoints-documentation)
12. [Troubleshooting](#troubleshooting)
13. [Future Enhancements](#future-enhancements)

---

## 1. Project Overview

Phishing attacks remain one of the most prominent cyber attack vectors globally. Fraudulent websites are rapidly registered to harvest bank credentials, corporate single sign-on (SSO) secrets, and personal information.

PhishGuard solves this problem by providing:
- An intuitive, cybersecurity-themed dashboard for end users and analysts.
- Real-time URL normalization and lexical threat evaluation.
- High-availability REST communication between the Node.js backend and an external Python ML classifier.
- Persistent audit logs and telemetry stored in MongoDB.

---

## 2. Key Features

- **Cybersecurity SaaS Aesthetics**: Modern dark theme with glassmorphism, glowing telemetry indicators, responsive layouts, and interactive SVG charts.
- **Real-Time URL Scanner**: Evaluates target domains, displaying verdict (**PHISHING** or **LEGITIMATE**), model confidence percentage, and risk levels (**HIGH**, **MEDIUM**, **LOW**).
- **Zero Fake Predictions**: Strictly relies on external ML service responses, throwing friendly `503 Service Unavailable` advisories if the ML service is unreachable.
- **User Authentication**: Secure registration and login powered by `bcryptjs` password hashing and stateless `jsonwebtoken` (JWT) authorization.
- **Scan History & Auditing**: Filter previous scans by verdict, sort by date or confidence, search by URL keyword, and delete audit records.
- **Interactive Security Dashboard**: Real-time stats showing total scans, threat detection rates, and a visual threat distribution donut chart.
- **Academic Architecture Page**: Educational walkthrough explaining phishing concepts, lexical features, and the end-to-end pipeline.

---

## 3. Technologies Used

### Frontend
- **React 18** (SPA architecture)
- **Vite** (Next-generation high-speed bundler)
- **React Router v6** (Client-side routing & protected routes)
- **Axios** (Centralized HTTP client with JWT interceptors)
- **Lucide React** (Vector cybersecurity icon set)
- **Pure CSS3** (Custom design tokens, glassmorphism, responsive grid)

### Backend
- **Node.js** (v18+)
- **Express.js** (REST API framework)
- **MongoDB & Mongoose** (NoSQL document store & ODM)
- **JWT (JSON Web Tokens)** (Stateless authorization)
- **bcryptjs** (Salted password hashing)
- **CORS & Dotenv** (Cross-origin configuration & environment variables)
- **Validator.js** (Robust URL and email sanitization)

### Machine Learning Microservice
- **Python 3.x**
- **Flask / FastAPI** (Lightweight HTTP service)
- **Flask-CORS** (Cross-origin support)
- Compatible with: **scikit-learn**, **XGBoost**, **joblib**, **pickle**, or **TensorFlow**

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser                           │
│     (React.js + Vite UI running on http://localhost:5173)   │
└──────────────────────────────┬──────────────────────────────┘
                               │
                      Axios HTTP Requests
                      Bearer Token Auth
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Node.js / Express Server                    │
│                 (Running on port 4000)                      │
│                                                             │
│   ├── authController.js     (Register, Login, Me)           │
│   ├── predictionController  (Check, History, Stats)         │
│   └── mlService.js          (External API Bridge)           │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
      Mongoose Queries               HTTP POST /predict
      (Scans, Users)                 { "url": "..." }
               ▼                              ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│      MongoDB Database        │ │    Python ML API Server    │
│    (Local or Atlas URI)      │ │   (Running on port 5000)   │
│                              │ │                            │
│  - users collection          │ │  1. Extract URL Features   │
│  - predictions collection    │ │  2. Run Model.predict()    │
└──────────────────────────────┘ │  3. Return JSON Verdict    │
                                 └────────────────────────────┘
```

---

## 5. Directory Structure

```
Project/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection logic
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, profile
│   │   └── predictionController.js # URL scans, history, dashboard stats
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT Bearer token verification
│   │   └── errorMiddleware.js    # 404 and global error handlers
│   ├── models/
│   │   ├── User.js               # User mongoose schema with bcrypt
│   │   └── Prediction.js         # Scan records mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth routes
│   │   └── predictionRoutes.js   # /api/predictions routes
│   ├── services/
│   │   └── mlService.js          # HTTP integration bridge to Python ML API
│   ├── utils/
│   │   └── urlValidator.js       # URL normalization and validation
│   ├── .env                      # Backend environment variables
│   ├── .env.example              # Template environment variables
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express application entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Footer.jsx        # Footer with academic attribution
│   │   │   ├── Navbar.jsx        # Responsive navigation bar
│   │   │   ├── PredictionCard.jsx # Formatted scan verdict report card
│   │   │   ├── ProtectedRoute.jsx # Route guard for logged-in users
│   │   │   └── StatCard.jsx      # Dashboard metric card component
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global user authentication state
│   │   ├── pages/
│   │   │   ├── About.jsx         # System architecture & ML guide
│   │   │   ├── Dashboard.jsx     # Security dashboard & SVG donut chart
│   │   │   ├── Detect.jsx        # Live URL inspection scanner page
│   │   │   ├── History.jsx       # Searchable & filterable scan history
│   │   │   ├── Home.jsx          # Landing page & pipeline showcase
│   │   │   ├── Login.jsx         # Sign-in page
│   │   │   └── Register.jsx      # Account creation page
│   │   ├── services/
│   │   │   └── api.js            # Axios instance with request/response interceptors
│   │   ├── App.jsx               # Application routes
│   │   ├── index.css             # Cybersecurity design system
│   │   └── main.jsx              # React DOM render root
│   ├── index.html                # HTML5 shell with Google Fonts
│   ├── vite.config.js            # Vite bundler config
│   ├── .env                      # Frontend environment variables
│   ├── .env.example              # Template variables
│   └── package.json              # Frontend dependencies
│
├── ml_service_template/
│   ├── app.py                    # Starter Python Flask REST API
│   ├── requirements.txt          # Python dependencies
│   └── README.md                 # Guide to plugging in your trained ML model
│
└── README.md                     # Comprehensive project documentation
```

---

## 6. Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: v18.0.0 or later (v20+ recommended)
- **npm**: v9.0.0 or later
- **MongoDB**: Installed locally (`mongodb://127.0.0.1:27017`) or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud cluster.
- **Python**: v3.8+ (for running the ML API service)

---

## 7. Environment Variables

### Backend (`backend/.env`)
```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/phishguard
JWT_SECRET=phishguard_secure_jwt_secret_key_rbu_mca_2026
ML_API_URL=http://localhost:5000/predict
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:4000/api
```

---

## 8. Backend Setup (Node.js & Express)

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Verify that your `.env` file exists and has the correct `MONGO_URI`.
4. Start the backend development server:
   ```bash
   npm run dev
   ```
5. The backend will start on **`http://localhost:4000`**. You can verify health at:
   `http://localhost:4000/api/health`

---

## 9. Frontend Setup (React.js & Vite)

1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to:
   **`http://localhost:5173`**

---

## 10. Connecting Your Python Machine Learning Model

The application includes a starter template located in `ml_service_template/`.

### Step 1: Start the Python Service
1. Open a terminal in `ml_service_template/`:
   ```bash
   cd ml_service_template
   ```
2. Install Python requirements:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Python API:
   ```bash
   python app.py
   ```
   The service will listen on `http://localhost:5000`.

### Step 2: The API Contract Expected by the MERN Backend
When a user clicks **"Analyze Website"**, the Node.js backend sends:
```http
POST http://localhost:5000/predict
Content-Type: application/json

{
  "url": "https://example.com"
}
```

Your Python API must return a JSON response matching:
```json
{
  "prediction": "Phishing",
  "probability": 0.94
}
```
*or*
```json
{
  "prediction": "Legitimate",
  "probability": 0.97
}
```

### Step 3: Plugging in Your Trained Model
Inside `ml_service_template/app.py`:
```python
import joblib

# 1. Load your trained model (.pkl or .joblib)
model = joblib.load('my_phishing_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    url = data['url']
    
    # 2. Extract features from the URL (lexical length, special chars, tokens)
    features = extract_url_features(url)
    
    # 3. Model inference
    prediction_class = model.predict([features])[0]
    probability = model.predict_proba([features])[0][prediction_class]
    
    verdict = "Phishing" if prediction_class == 1 else "Legitimate"
    
    return jsonify({
        "prediction": verdict,
        "probability": round(float(probability), 2)
    })
```

---

## 11. API Endpoints Documentation

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Registers a new user account |
| `POST` | `/api/auth/login` | Public | Authenticates credentials and returns JWT |
| `POST` | `/api/auth/logout` | Public | Terminates session |
| `GET` | `/api/auth/me` | Protected | Returns profile of currently authenticated user |

#### Register Payload:
```json
{
  "name": "Chethan R",
  "email": "analyst@rbu.edu",
  "password": "Password123"
}
```

---

### Prediction Routes (`/api/predictions`)
*All prediction routes require `Authorization: Bearer <token>`.*

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/predictions/check` | Protected | Normalizes URL, calls Python ML API, saves verdict |
| `GET` | `/api/predictions/history` | Protected | Retrieves scan history with search/filter/sort |
| `GET` | `/api/predictions/stats` | Protected | Returns aggregated telemetry for dashboard |
| `GET` | `/api/predictions/:id` | Protected | Retrieves single scan report by ObjectId |
| `DELETE` | `/api/predictions/:id` | Protected | Removes scan record from user's history |

#### Check URL Payload:
```json
{
  "url": "https://secure-login-verify.com/bank"
}
```

---

## 12. Troubleshooting

### 1. "Python ML Service Unavailable (503)"
- This means your Node.js backend reached out to `http://localhost:5000/predict`, but nothing is listening on port `5000`.
- **Fix**: Open a terminal, go into `ml_service_template/` and run `python app.py`.

### 2. "Could not connect to MongoDB"
- Ensure your local MongoDB service is running via `mongod` or Windows Services.
- Alternatively, sign up for a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster and set `MONGO_URI` in `backend/.env`.

### 3. "Not authorized, token invalid or expired (401)"
- The JWT session has expired or is invalid. Log in again via the `/login` page.

---

## 13. Future Enhancements

- [ ] **WHOIS & DNS Integration**: Adding domain age and registrar checks into feature vectors.
- [ ] **Browser Extension**: A Chrome extension sending visited URLs directly to `/api/predictions/check`.
- [ ] **Ensemble Classifier**: Combining Random Forest, LightGBM, and BERT URL tokenizers.
- [ ] **Threat Feed Export**: Export scan history to CSV, JSON, and STIX/TAXII threat feeds.

---

## Project Attribution

- **Institution**: Shri Ramdeobaba University (RBU)
- **Program**: MCA (Artificial Intelligence & Machine Learning)
- **Semester**: Semester - III Practical
- **Course**: Machine Learning Mini-Project

