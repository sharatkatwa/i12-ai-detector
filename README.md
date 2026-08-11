# VeriText &bull; AI Admissions Essay Detector

> **2026 i12 HR Drive Hackathon — Project 2: AI Detector for Admissions Essays**

VeriText is an evidence-based, non-wrapper AI detection platform designed specifically for college admissions essays. Instead of relying on opaque LLM chat model wrappers, VeriText combines **Random Forest Machine Learning** trained on linguistic feature vectors with deep statistical Natural Language Processing (NLP) to inspect vocabulary diversity, sentence length variation (burstiness), lexical density, POS tag distributions, and paragraph-level risk.

---

## 🌟 Key Features

- **🔬 Evidence-Based Detection (No Chat Wrapper):** Operates on quantitative linguistic signals (Type-Token Ratio, Burstiness, Lexical Density, POS distributions) rather than asking a chat model for a blind verdict.
- **📄 Paragraph-Level Analysis:** Breaks essays down paragraph-by-paragraph to detect mixed or partially AI-assisted writing (e.g., human-written essays polished by machine learning).
- **🌲 Trained ML Classifier:** Features a custom-trained **Random Forest Classifier** (`finetune/ai_detector.pkl`) trained on feature vectors extracted from human and machine essay corpora.
- **🧠 Natural Language Rationale Engine:** Automatically generates human-readable evidence explanations backing every verdict with statistical data.
- **💻 Modern React UI:** Split-screen dashboard built with Vite, React, and Tailwind CSS featuring drag-and-drop file upload, live word/character counters, and interactive tabbed analytics.
- **⚡ Microservice Architecture:** Clean separation of concerns between React Frontend, Express API Gateway, and FastAPI Python ML Service.

---

## 🏗️ Architecture & System Workflow

```
┌────────────────────────────────┐
│     React Frontend (Vite)      │
│       (Port 5173 / Client)     │
└───────────────┬────────────────┘
                │  POST /api/analyze
                ▼
┌────────────────────────────────┐
│     Express API Gateway        │
│       (Port 3000 / Backend)    │
└───────────────┬────────────────┘
                │  POST /predict (HTTP)
                ▼
┌────────────────────────────────┐
│   FastAPI Python ML Service    │
│      (Port 8000 / AI-SERVICE)  │
├────────────────────────────────┤
│ • Random Forest Classifier     │
│ • spaCy NLP Feature Extractor  │
│ • Paragraph Breakdown Engine   │
│ • Evidence Rationale Generator │
└────────────────────────────────┘
```

---

## 📁 Repository Structure

```
AI-detector/
├── AI-SERVICE/                  # Python FastAPI ML Microservice
│   ├── app.py                   # FastAPI REST entry point (/predict)
│   ├── predictor.py             # Main prediction orchestrator
│   ├── detector.py              # Loads Random Forest model & executes inference
│   ├── metrics.py               # spaCy & statistical NLP feature extraction
│   ├── paragraph_analyzer.py    # Paragraph segmentation & sub-analysis
│   ├── reasoner.py              # Rule-based rationale evidence generator
│   ├── report.py                # Final JSON payload formatter
│   ├── finetune/                # Model training & dataset scripts
│   │   ├── ai_detector.pkl      # Trained Random Forest classifier weights
│   │   └── train_features.py    # Feature extraction & model training script
│   ├── samples/                 # Sample human, AI, and mixed test essays
│   └── requirements.txt         # Python dependencies
│
├── backend/                     # Express.js API Gateway
│   ├── server.js                # Server entry point
│   ├── package.json
│   └── src/
│       ├── app.js               # Express application middleware
│       ├── config/db.js         # Mongoose MongoDB connection
│       ├── routes/index.js      # Base API router (/api)
│       └── modules/
│           └── analyse/         # Essay analysis proxy controller & routes
│
├── client/                      # React Frontend App
│   ├── index.html
│   ├── vite.config.js           # Vite dev server proxy configuration
│   ├── package.json
│   └── src/
│       ├── App.jsx              # Main dual-panel layout
│       ├── axios/apiInstance.js # Axios HTTP API client
│       └── components/
│           ├── InputPanel.jsx   # Text area & file drag-and-drop component
│           └── ReportPanel.jsx  # Interactive multi-tab analysis report
│
└── README.md
```

---

## 📊 Detection Signals & Methodology

VeriText evaluates essays using quantitative signals proven to distinguish human prose from machine-generated text:

| Signal / Metric | Method / Formula | Why Machine Text Differs |
| :--- | :--- | :--- |
| **Vocabulary Diversity (TTR)** | Type-Token Ratio ($\frac{\text{Unique Words}}{\text{Total Words}}$). | LLMs draw from predictable token distributions, resulting in lower vocabulary variation in extended passages. |
| **Sentence Length Variation** | Standard deviation of word count across sentences (Burstiness). | AI text exhibits uniform, steady sentence lengths. Human writing fluctuates naturally between short punchy lines and complex clauses. |
| **Lexical Density** | Ratio of content words (Nouns, Verbs, Adjectives, Adverbs) to total words via spaCy POS tagging. | Machine text often overuses academic transition fillers, altering the ratio of dense content words. |
| **POS Distribution** | Syntactic token tagging via spaCy (`en_core_web_sm`). | Measures syntactic structure uniformity across paragraphs. |

---

## 🚀 Quick Start & Installation Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **Python**: `v3.10` - `v3.12`
- **Git**

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/sharatkatwa/i12-ai-detector.git
cd i12-ai-detector
```

---

### Step 2: Set up Python AI Service (`AI-SERVICE`)

```bash
# Navigate to AI-SERVICE directory
cd AI-SERVICE

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# Mac/Linux:
# source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Download spaCy English language model
python -m spacy download en_core_web_sm

# Start FastAPI service on port 8000
uvicorn app:app --reload --port 8000
```
*FastAPI ML Service will run at: `http://localhost:8000`*

---

### Step 3: Set up Backend API Gateway (`backend`)

Open a new terminal window:

```bash
cd backend

# Install Node.js dependencies
npm install

# Create environment configuration file (.env)
# Specify python service endpoint
echo "PORT=3000" > .env
echo "PYTHON_API_URL=http://localhost:8000" >> .env
echo "MONGODB_URI=mongodb://127.0.0.1:27017/ai-detector" >> .env

# Start Express server on port 3000
npm run dev
```
*Express Gateway will run at: `http://localhost:3000`*

---

### Step 4: Set up React Frontend (`client`)

Open a third terminal window:

```bash
cd client

# Install frontend dependencies
npm install

# Start Vite React development server on port 5173
npm run dev
```
*React Frontend will open at: `http://localhost:5173`*

---

## 📡 API Specification

### `POST /api/analyze` (Backend Gateway)

**Request Body:**
```json
{
  "essay": "Paste admissions essay text here..."
}
```

**Response JSON Schema:**
```json
{
  "success": true,
  "data": {
    "summary": {
      "classification": "Likely Human Written",
      "ai_probability": 28.57,
      "confidence": "High",
      "processing_time": 142.15,
      "model": "Random Forest - Linguistic Feature Detector"
    },
    "basic_statistics": {
      "word_count": 1663,
      "sentence_count": 67,
      "paragraph_count": 7,
      "character_count": 10210,
      "reading_time_minutes": 8.3,
      "average_word_length": 5.13
    },
    "writing_style": {
      "vocabulary_diversity": 0.46,
      "average_sentence_length": 24.82,
      "sentence_length_variation": 10.88,
      "lexical_density": 0.46,
      "unique_words": 760,
      "content_words": 771
    },
    "language_analysis": {
      "noun_count": 369,
      "verb_count": 202,
      "adjective_count": 135,
      "adverb_count": 65,
      "pronoun_count": 113
    },
    "reasons": [
      "Vocabulary diversity is within the expected range.",
      "Sentence lengths vary naturally."
    ],
    "paragraph_analysis": {
      "summary": {
        "total_paragraphs": 7,
        "analyzed_paragraphs": 7,
        "likely_ai": 2,
        "likely_human": 5,
        "too_short": 0,
        "ai_paragraph_percentage": 28.57
      },
      "details": [
        {
          "paragraph": 1,
          "preview": "Years ago, my professor would make...",
          "status": "Analyzed",
          "prediction": {
            "classification": "Likely Human Written",
            "ai_probability": 36.68,
            "confidence": "Medium"
          },
          "metrics": {
            "word_count": 219,
            "vocabulary_diversity": 0.72,
            "sentence_length_variation": 13.12
          }
        }
      ]
    }
  }
}
```

---

## 📜 Evaluation & Limitations Disclosure

In accordance with the hackathon submission criteria:
1. **Honest Accuracy Reporting:** Statistical feature classifiers can exhibit edge cases on non-standard writing styles.
2. **ESL Writer Consideration:** Non-native English (ESL) writers often utilize structured, highly repetitive transition words that can mimic machine patterns. VeriText incorporates sentence length variance and spaCy POS distribution metrics to reduce false positives on ESL applicants.
3. **Short Passage Limit:** Paragraphs under ~20 words are marked as *"Too short to analyze"* to prevent skewed statistical ratios.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, Lucide Icons, Axios
- **Backend Gateway:** Node.js, Express, Mongoose, Cookie-Parser, CORS
- **ML / AI Service:** Python 3.12, FastAPI, Uvicorn, spaCy, scikit-learn (Random Forest), pandas, joblib, NLTK, Pydantic

---

## 👤 Author & Acknowledgments

Developed for the **2026 i12 HR Drive Hackathon**.

- GitHub: [@sharatkatwa](https://github.com/sharatkatwa)
