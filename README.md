# Student360 – AI Early Warning System for Student Retention
> **KPMG Ideation Challenge 04 | Production ML, Explainability & Decision Support System**

Student360 is an explainable AI retention platform that transforms student persistence from reactive crisis management into proactive, evidence-based triage. Powered by an enterprise-grade XGBoost classifier trained on 36 canonical UCI Higher Education features, Student360 pairs calibrated dropout risk scoring with local SHAP feature attributions and true semester-over-semester (Sem 1 &rarr; Sem 2) academic progression trajectories. Designed with strict human-in-the-loop governance, the system equips academic advisors with counterfactual What-If simulation and actionable, auditable intervention workflows.

---

## ⚡ Run in 60 Seconds

### Prerequisites
- **Python 3.10+** (Python 3.11 recommended)
- **Node.js 18+** & **npm**

---

### Step 1: Launch Backend (FastAPI + XGBoost + SHAP)
```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Start the FastAPI API server
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000
```
- API Base URL: `http://localhost:8000`
- Interactive OpenAPI Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

---

### Step 2: Launch Frontend (React + Vite)
```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install UI dependencies
npm install

# 3. Launch Vite development server
npm run dev
```
- Web Application: `http://localhost:3000`
- Communicates directly with the live backend at `http://localhost:8000`

---

## 🧪 End-to-End Verification & Testing

Execute the comprehensive test suite validating ML inference, SHAP feature mapping, Sem1&rarr;Sem2 trajectory generation, and all six REST endpoints:

```bash
# Run the complete test suite (21 unit and integration tests)
pytest backend/tests -v

# Run the live end-to-end integration and frontend contract verification
python backend/tests/verify_frontend_integration.py
```

### Verified Test Summary
```text
==============================================================================
 STUDENT360 FRONTEND-BACKEND INTEGRATION: FINAL VERIFICATION SUMMARY
==============================================================================
[PASS] 1. GET /health                     : Operational status OK
[PASS] 2. GET /students/priority-queue    : 10 students ranked, top risk: 99
[PASS] 3. GET /students/{id}              : Profile verified, Risk: 74 (High), Reasons: 5
[PASS] 4. POST /students/{id}/what-if     : Original: 74 -> Simulated: 12 (Low)
[PASS] 5. POST /intervention              : Status: approved, Category: Academic Counseling
[PASS] 6. GET /cohort/insights            : Total: 10, Top Global SHAP: Curricular units 2nd sem (approved)
[PASS] 7. Data Contract Integrity         : Zero synthetic columns, 36 UCI features only, frozen notes verified
==============================================================================
OVERALL RESULT: SUCCESS (All 6 core endpoints + React contracts 100% verified)
==============================================================================
```

---

## 🛡️ Strict Data Provenance & Academic Integrity

- **100% Real UCI Features**: Exclusively built upon the 36 authentic attributes from the UCI Machine Learning Repository dataset (*Predict students' dropout and academic success*).
- **Zero Fictional Attributes**: Never invents or relies on synthetic columns such as `attendance`, `study_time`, or `homework_ratio`.
- **True Semester Progression**: Academic trajectories reflect real 1st semester vs. 2nd semester curricular units (`enrolled`, `approved`, `grade`, `evaluations`) accompanied by the mandatory provenance disclaimer:
  > *"Based on actual 1st vs 2nd semester curricular units from the dataset"*
- **Two-Space Explainability**: TreeExplainer computes attributions across the 233 one-hot/scaled feature space and aggregates them back to canonical UCI features, preventing one-hot fragmentation.
- **Human-in-the-Loop Governance**: AI drafts recommendations and projects outcomes; academic advisors retain authorization authority (`requires_human_approval: True`).

---

## 🏗️ Repository Architecture

```text
Student360/
├── backend/                      # Production FastAPI service layer
│   ├── app/
│   │   ├── main.py               # Application factory & lifespan artifact loader
│   │   ├── config.py             # Path & CORS environment configuration
│   │   ├── schemas.py            # Pydantic v2 frozen contract schemas
│   │   ├── routes/               # API route controllers
│   │   │   ├── students.py       # Priority queue & individual profile endpoints
│   │   │   ├── simulation.py     # What-If counterfactual simulation
│   │   │   ├── intervention.py   # Human-in-the-loop intervention draft & approval
│   │   │   └── cohort.py         # Cohort risk distribution & global SHAP
│   │   └── services/             # Service adapters connecting to ML layer
│   │       ├── model_service.py  # XGBoost prediction adapter
│   │       ├── shap_service.py   # SHAP explainability adapter
│   │       ├── trajectory_service.py # Sem1->Sem2 trajectory adapter
│   │       ├── student_service.py# Demo student dataset query cache
│   │       ├── cohort_service.py # Aggregate risk & macro analytics
│   │       └── intervention_service.py # Action planning & simulated outcome
│   └── tests/                    # 21 integration and regression tests
├── frontend/                     # Modern React 18 + Vite SPA
│   ├── src/
│   │   ├── components/           # Modular UI components (RiskCard, Trajectory, SHAP, What-If)
│   │   ├── pages/                # PriorityQueue, Student360, CohortInsights
│   │   └── services/
│   │       └── api.js            # Normalized API client with offline safety net
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite build configuration (Port 3000)
├── ml/                           # Core ML modeling subsystems
│   ├── prediction/               # Model inference pipeline & validation
│   ├── explainability/           # TreeExplainer & feature attribution grouping
│   ├── trajectory/               # Real Sem1->Sem2 milestone engine
│   └── training/                 # Preprocessor fitting utilities
├── models/                       # Pre-trained enterprise model artifacts
│   ├── xgboost_model_v1.joblib   # Serialized XGBClassifier
│   └── preprocessor.joblib       # Fitted ColumnTransformer (233 transformed features)
├── docs/                         # Specifications & verified demo records
│   ├── DEMO_STUDENTS.json        # 10 verified test student profiles
│   ├── DEMO_STUDENTS.md          # Ground truth cohort documentation
│   └── ML_FEATURE_SCHEMA.md      # Schema documentation for all 36 UCI features
├── requirements.txt              # Unified Python dependencies
├── .gitignore                    # Clean production ignore definitions
└── README.md                     # Project overview & running instructions
```

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Machine Learning** | XGBoost 2.0+, scikit-learn, SHAP (TreeExplainer), joblib, pandas, NumPy |
| **Backend & API** | FastAPI, Pydantic v2, Starlette, Uvicorn, httpx, pytest |
| **Frontend & UI** | React 18, Vite, Tailwind CSS, Recharts, Lucide React, Axios |
| **Data Provenance** | UCI Machine Learning Repository (*Higher Education Portuguese Dataset*) |
