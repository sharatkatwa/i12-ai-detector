# VeriText &bull; Forensic AI Admissions Essay Detector

> **2026 i12 HR Drive Hackathon — Project 2: AI Detector for Admissions Essays**  
> *An evidence-based, explainable, non-wrapper forensic AI detection platform designed specifically for college admissions essays.*

[![FastAPI](https://img.shields.io/badge/FastAPI-0.111.0-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.22-000000?style=flat&logo=express)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-Random--Forest-F7931E?style=flat&logo=scikit-learn)](https://scikit-learn.org/)
[![spaCy](https://img.shields.io/badge/spaCy-en__core__web__sm-09A3D5?style=flat&logo=spacy)](https://spacy.io/)

---

## 📑 Table of Contents

- [Overview & Philosophy](#-overview--philosophy)
- [Key Features & Capabilities](#-key-features--capabilities)
- [System Architecture](#-system-architecture)
- [Project Directory Structure](#-project-directory-structure)
- [Linguistic Features & Detection Methodology](#-linguistic-features--detection-methodology)
- [How to Run the Project (Step-by-Step)](#-how-to-run-the-project-step-by-step)
  - [Prerequisites](#prerequisites)
  - [1. Clone Repository](#1-clone-repository)
  - [2. Start Python AI Service (`AI-SERVICE`)](#2-start-python-ai-service-ai-service)
  - [3. Start Express API Gateway (`backend`)](#3-start-express-api-gateway-backend)
  - [4. Start React Frontend (`client`)](#4-start-react-frontend-client)
- [API Documentation & Schemas](#-api-documentation--schemas)
  - [`POST /api/analyze` (Express Gateway)](#post-apianalyze-express-gateway)
  - [`POST /predict` (FastAPI Service)](#post-predict-fastapi-service)
- [Model Training & Finetuning Pipeline](#-model-training--finetuning-pipeline)
- [Fairness, ESL Considerations & Ethics](#-fairness-esl-considerations--ethics)
- [Tech Stack](#-tech-stack)

---

## 🔍 Overview & Philosophy

Most commercial AI detectors rely on opaque chat-model wrappers or superficial perplexity scores that yield unexplainable binary verdicts. **VeriText** takes a **transparent, forensic approach**:

1. **Zero LLM Wrapper Reliance**: Uses a trained **Random Forest Machine Learning Classifier** operating on 16 quantitative statistical and NLP feature vectors.
2. **Transparent Evidence & Reasoning**: Rather than giving an arbitrary percentage, VeriText exposes the exact syntactic, lexical, and structural metrics behind every verdict.
3. **Paragraph-Level Forensics**: Pinpoints hybrid/mixed essays where an applicant may have written authentic paragraphs alongside AI-generated or AI-polished sections.
4. **Admissions-Specific Calibration**: Tuned to avoid penalizing non-native English (ESL) applicants who naturally use structured transitions.

---

## ✨ Key Features & Capabilities

- 🛡️ **Forensic Dark UI Workspace**: Premium VERAX-inspired dark interface (`#131314`), featuring line-numbered code-style text editor, drag-and-drop file ingestion, live word/character counters, and session status indicators.
- 📊 **Multi-Dimensional Inspection Tabs**:
  - **Verdict Tab**: Large AI probability dial, classification banner, model confidence score, and natural language **Reasoning Log**.
  - **Paragraphs Tab**: Granular paragraph breakdown with status badges (`Likely Human`, `Likely AI`, `Too short`), individual AI probabilities, word counts, and burstiness ratings.
  - **Metrics Tab**: Deep linguistic statistics including Type-Token Ratio (TTR), Sentence Length Variation (Burstiness), Lexical Density, and Reading Time.
  - **POS Tag Tab**: Part-of-speech distributions across Nouns, Verbs, Adjectives, Adverbs, and Pronouns.
- ⚡ **Microservice Architecture**: Decoupled 3-tier structure (React 19 Frontend $\rightarrow$ Express 4 API Gateway $\rightarrow$ FastAPI Python ML Service).
- 🌲 **Trained Classifier (`ai_detector.pkl`)**: 100-estimator Random Forest trained on extracted linguistic feature vectors across diverse human and AI essay datasets.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Tier (Port 5173)"]
        UI["React 19 + Tailwind v4 UI\nForensic Workspace"]
        IP["InputPanel (Editor / Upload)"]
        RP["ReportPanel (Verdict / Tabs / POS)"]
        UI --> IP
        UI --> RP
    end

    subgraph Backend ["API Gateway Tier (Port 3000)"]
        EXP["Express.js Server"]
        AN["Analyse Controller & Route"]
        DB[("MongoDB Database")]
        EXP --> AN
        EXP -.-> DB
    end

    subgraph AIService ["AI Microservice Tier (Port 8000)"]
        FA["FastAPI Application"]
        PRED["Predictor Orchestrator"]
        METRICS["spaCy Linguistic Feature Extractor\n(16 Features)"]
        RF["Random Forest Classifier\n(finetune/ai_detector.pkl)"]
        PA["Paragraph Analyzer Engine"]
        REASON["Explainable Reasoning Engine"]
        REP["Report Builder"]

        FA --> PRED
        PRED --> METRICS
        PRED --> RF
        PRED --> PA
        PRED --> REASON
        PRED --> REP
    end

    IP -- "POST /api/analyze (Axios)" --> EXP
    AN -- "POST /predict (HTTP)" --> FA
    REP -- "Structured JSON Payload" --> AN
    AN -- "Response" --> RP
```

---

## 📁 Project Directory Structure

```
AI-detector/
├── AI-SERVICE/                        # Python FastAPI ML Microservice (Port 8000)
│   ├── app.py                         # FastAPI REST application routes (/predict, /)
│   ├── predictor.py                   # Main prediction orchestrator
│   ├── detector.py                    # Random Forest inference & probability classification
│   ├── metrics.py                     # spaCy NLP & statistical metric extraction
│   ├── paragraph_analyzer.py          # Paragraph segmentation & per-paragraph inference
│   ├── reasoner.py                    # Rule-based natural language evidence generator
│   ├── report.py                      # Assembles full structured forensic JSON payload
│   ├── chunker.py                     # Text chunking & token normalization utilities
│   ├── chunk_predictor.py             # Sub-chunk prediction aggregation
│   ├── requirements.txt               # Pinned Python package dependencies
│   ├── finetune/                      # Model training & dataset pipelines
│   │   ├── ai_detector.pkl            # Trained Random Forest classifier binary
│   │   ├── train_features.py          # Feature extraction & scikit-learn training script
│   │   ├── prepare_dataset.py         # CSV cleaning & dataset normalization
│   │   ├── generate_features.py       # Batch feature vector generation
│   │   └── inspect_dataset.py         # Statistical dataset distribution explorer
│   ├── utils/                         # Tokenization & classifier helpers
│   │   ├── classifier_model.py        # RoBERTa / Transformer integration pipeline
│   │   ├── nlp.py                     # spaCy pipeline loader
│   │   └── split_paragraph.py         # Paragraph splitting helper
│   └── samples/                       # Human, AI, and mixed sample essay test cases
│
├── backend/                           # Node.js Express.js API Gateway (Port 3000)
│   ├── server.js                      # Application entry point & DB initialization
│   ├── package.json                   # Backend dependencies & scripts
│   ├── .env                           # Environment configuration (Port, URLs)
│   └── src/
│       ├── app.js                     # Express middleware, CORS, routing
│       ├── config/
│       │   └── db.js                  # MongoDB Mongoose connection
│       ├── routes/
│       │   └── index.js               # Main `/api` router
│       └── modules/
│           └── analyse/               # Essay analysis controller, proxy & schema
│               ├── analyse.controller.js
│               ├── analyse.routes.js
│               └── analyse.service.js
│
├── client/                            # React 19 + Vite Frontend (Port 5173)
│   ├── index.html                     # HTML5 shell with Google Fonts (Manrope, Inter)
│   ├── vite.config.js                 # Vite configuration with `/api` proxy to Express
│   ├── package.json                   # Frontend dependencies (Tailwind v4, Lucide, Axios)
│   └── src/
│       ├── main.jsx                   # React root mount
│       ├── App.jsx                    # Top navbar, toolbar, dual-panel grid, status bar
│       ├── index.css                  # Forensic dark theme tokens & scrollbar styling
│       ├── axios/
│       │   └── apiInstance.js         # Configured Axios client
│       └── components/
│           ├── InputPanel.jsx         # Line-numbered editor, drag & drop, word/char counts
│           └── ReportPanel.jsx        # Forensic dashboard (Verdict, Paragraphs, Metrics, POS)
│
└── README.md                          # Comprehensive documentation
```

---

## 🔬 Linguistic Features & Detection Methodology

The feature extraction engine (`metrics.py`) computes **16 distinct features** mapped into four analytical categories:

| Category | Feature Name | Description & Method |
| :--- | :--- | :--- |
| **Basic Statistics** | `word_count` | Total word token count using whitespace and punctuation tokenization. |
| | `sentence_count` | Total sentence count segmented via spaCy sentence boundaries. |
| | `character_count` | Raw character length of input text. |
| | `reading_time_minutes` | Estimated reading duration based on average human reading speeds (200 WPM). |
| | `average_word_length` | Average character length per word ($\frac{\text{Chars}}{\text{Words}}$). |
| **Writing Style** | `vocabulary_diversity` | **Type-Token Ratio (TTR)**: $\frac{\text{Unique Words}}{\text{Total Words}}$. AI text has low variance in vocabulary. |
| | `average_sentence_length` | Average number of words per sentence. |
| | `sentence_length_variation` | **Burstiness**: Standard deviation ($\sigma$) of sentence lengths. AI produces steady, uniform sentences; humans fluctuate. |
| | `lexical_density` | Percentage of informational content words vs grammatical function tokens. |
| | `unique_words` | Total unique lemmas across the text. |
| | `content_words` | Count of content-bearing lexical tokens (Nouns + Verbs + Adjectives + Adverbs). |
| **Language Analysis** | `noun_count` | Count of nouns tagged by spaCy (`NOUN`, `PROPN`). |
| | `verb_count` | Count of active and passive verbs (`VERB`, `AUX`). |
| | `adjective_count` | Count of descriptive modifiers (`ADJ`). |
| | `adverb_count` | Count of adverbial modifiers (`ADV`). |
| | `pronoun_count` | Count of first, second, and third-person pronouns (`PRON`). |

---

## 🚀 How to Run the Project (Step-by-Step)

To run the complete VeriText application, you will open **3 terminal windows** (one for each microservice).

### Prerequisites

Ensure the following tools are installed on your machine:
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **Python**: `v3.10` - `v3.12` ([Download Python](https://www.python.org/))
- **Git**
- **MongoDB** *(Optional — backend gracefully starts if local MongoDB is offline)*

---

### 1. Clone Repository

```bash
git clone https://github.com/sharatkatwa/i12-ai-detector.git
cd i12-ai-detector/AI-detector
```

---

### 2. Start Python AI Service (`AI-SERVICE`)

> **Terminal 1** &bull; Runs the FastAPI ML inference service on port `8000`.

```bash
# Navigate to AI-SERVICE
cd AI-SERVICE

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On Windows (CMD):
# .\venv\Scripts\activate.bat
# On macOS / Linux:
# source venv/bin/activate

# Upgrade pip and install all required dependencies
pip install --upgrade pip
pip install -r requirements.txt

# Download the spaCy English language model
python -m spacy download en_core_web_sm

# Launch the FastAPI service with hot-reload
uvicorn app:app --reload --port 8000
```

✅ **Verification**: Open [http://localhost:8000](http://localhost:8000) in your browser. You should see:
```json
{"message": "AI service is running"}
```

---

### 3. Start Express API Gateway (`backend`)

> **Terminal 2** &bull; Runs the Express.js gateway server on port `3000`.

```bash
# Navigate to backend
cd backend

# Install npm dependencies
npm install

# Verify or create the .env file
# (Ensure PORT=3000 and PYTHON_API_URL=http://127.0.0.1:8000)
```

Content of `backend/.env`:
```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/ai-detector
PYTHON_API_URL=http://127.0.0.1:8000
```

```bash
# Start the backend server (using nodemon for development)
npm run dev
```

✅ **Verification**: Open [http://localhost:3000](http://localhost:3000). You should see:
```json
{"status": "success", "message": "AI Detector API Server is running"}
```

---

### 4. Start React Frontend (`client`)

> **Terminal 3** &bull; Runs the Vite React dev server on port `5173`.

```bash
# Navigate to client
cd client

# Install frontend dependencies
npm install

# Start Vite development server
npm run dev
```

✅ **Verification**: Open [http://localhost:5173](http://localhost:5173) in your browser to interact with the **VeriText Forensic AI Workspace**.

---

## 📡 API Documentation & Schemas

### `POST /api/analyze` (Express Gateway)

**Endpoint**: `http://localhost:3000/api/analyze`  
**Description**: Accepts an essay, validates payload, and proxies request to the Python ML microservice.

#### Request Body
```json
{
  "essay": "Throughout my high school journey, I discovered an unwavering passion for computer science..."
}
```

#### Response Body (`200 OK`)
```json
{
  "success": true,
  "data": {
    "summary": {
      "classification": "Likely Human Written",
      "ai_probability": 14.32,
      "confidence": "High",
      "processing_time": 84.15,
      "model": "Random Forest - Linguistic Feature Detector"
    },
    "basic_statistics": {
      "word_count": 650,
      "sentence_count": 28,
      "paragraph_count": 4,
      "character_count": 4120,
      "reading_time_minutes": 3.25,
      "average_word_length": 5.12
    },
    "writing_style": {
      "vocabulary_diversity": 0.58,
      "average_sentence_length": 23.21,
      "sentence_length_variation": 11.45,
      "lexical_density": 0.52,
      "unique_words": 377,
      "content_words": 338
    },
    "language_analysis": {
      "noun_count": 162,
      "verb_count": 89,
      "adjective_count": 54,
      "adverb_count": 33,
      "pronoun_count": 41
    },
    "reasons": [
      "Vocabulary diversity is within the expected range.",
      "Sentence lengths vary naturally across paragraphs."
    ],
    "paragraph_analysis": {
      "summary": {
        "total_paragraphs": 4,
        "analyzed_paragraphs": 4,
        "likely_ai": 0,
        "likely_human": 4,
        "too_short": 0,
        "ai_paragraph_percentage": 0.0
      },
      "details": [
        {
          "paragraph": 1,
          "preview": "Throughout my high school journey, I discovered...",
          "status": "Analyzed",
          "prediction": {
            "classification": "Likely Human Written",
            "ai_probability": 12.5,
            "confidence": "High"
          },
          "metrics": {
            "word_count": 160,
            "vocabulary_diversity": 0.65,
            "sentence_length_variation": 10.8
          }
        }
      ]
    }
  }
}
```

---

### `POST /predict` (FastAPI Service)

**Endpoint**: `http://localhost:8000/predict`  
**Description**: Direct ML endpoint for calculating NLP features, running Random Forest inference, performing paragraph segmentation, and assembling the forensic report.

---

## 🌲 Model Training & Finetuning Pipeline

The model weights in `AI-SERVICE/finetune/ai_detector.pkl` can be inspected or retrained using the scripts provided in `AI-SERVICE/finetune/`:

```bash
cd AI-SERVICE/finetune

# 1. Clean and prepare raw dataset samples
python prepare_dataset.py

# 2. Extract 16 linguistic feature vectors from essay corpus
python generate_features.py

# 3. Train Random Forest Classifier & export ai_detector.pkl
python train_features.py

# 4. Test inference accuracy on held-out test essays
python test_trained_detector.py
```

---

## ⚖️ Fairness, ESL Considerations & Ethics

1. **Minimizing False Positives for Non-Native English (ESL) Applicants**:
   - ESL writers frequently use structured transitional devices (*"Furthermore"*, *"In conclusion"*).
   - VeriText evaluates multiple orthogonal dimensions (Burstiness $\sigma$, lexical richness, pronoun frequency) rather than penalizing formulaic vocabulary alone.
2. **Threshold Guardrails**:
   - $\ge 70\%$ AI Probability: Marked as **Likely AI Generated** (`High Confidence`).
   - $50\% - 69\%$ AI Probability: Marked as **Potentially AI-Assisted / Mixed** (`Medium Confidence`).
   - $< 50\%$ AI Probability: Marked as **Likely Human Written**.
3. **Short Paragraph Handling**:
   - Passages containing fewer than 20 words are categorized as *"Too short to analyze"* to prevent skewed Type-Token Ratios.

---

## 💻 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, Lucide Icons | Forensic dashboard with split-screen editor & analytics |
| **Backend Gateway** | Node.js, Express 4, Mongoose, Axios, Morgan | API routing, input sanitation, microservice proxy |
| **AI / NLP Service** | Python 3.12, FastAPI, Uvicorn, Pydantic | REST API for ML inference & payload formatting |
| **NLP & ML Engine** | spaCy (`en_core_web_sm`), scikit-learn, joblib, pandas | Syntactic parsing, POS tagging, Random Forest inference |

---

## 👥 Authors & Acknowledgments

Developed for the **2026 i12 HR Drive Hackathon**.

- **Repository**: [https://github.com/sharatkatwa/i12-ai-detector](https://github.com/sharatkatwa/i12-ai-detector)
- **Author**: [@sharatkatwa](https://github.com/sharatkatwa)
