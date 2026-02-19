# FGSM Adversarial Attack – Full Stack AI Project

## Overview

This project demonstrates the vulnerability of deep learning models to **adversarial attacks** using the **Fast Gradient Sign Method (FGSM)**. A pretrained image classification model is intentionally attacked with small, imperceptible perturbations to show how model predictions can change drastically.

The system is implemented as a **full‑stack AI application**:

- **Backend:** FastAPI + PyTorch (FGSM attack)
- **Frontend:** Next.js (interactive UI)
- **Purpose:** AI robustness testing & adversarial machine learning demonstration

---

## Project Structure

```
fgsm-ai-project/
│
├── backend/
│   ├── app_fgsm.py        # FastAPI app with FGSM endpoint
│   ├── fgsm.py            # FGSM attack implementation
│   ├── requirements.txt
│
├── frontend/
│   └── (Next.js application)
│
└── README.md
```

---

## How to Run Locally

### Backend (FastAPI + PyTorch)

1. Navigate to backend folder:

```bash
cd backend
```

2. Create and activate virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Run the FastAPI server:

```bash
uvicorn app_fgsm:app --reload
```

5. Open Swagger UI:

```
http://127.0.0.1:8000/docs
```

---

### Frontend (Next.js)

1. Navigate to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Open browser:

```
http://localhost:3000
```

---

## API Details

### POST /attack

**Input:**

- Image file (PNG/JPEG)
- Epsilon value (default = 0.1)

**Output (JSON):**

- Clean Prediction
- Adversarial Prediction
- Attack Success (true/false)
- Base64 Encoded Adversarial Image

---

## What is FGSM? (In My Own Words)

The **Fast Gradient Sign Method (FGSM)** is an adversarial attack technique that slightly modifies an input image in a direction that increases the model’s loss. Although the changes are usually invisible to humans, they can cause neural networks to make incorrect predictions.

FGSM works by computing the gradient of the loss with respect to the input image and adding a small perturbation (scaled by epsilon) in the direction of the gradient’s sign. This exposes how sensitive and non‑robust many deep learning models are.

---

## Observations

- Clean images often receive correct or reasonable predictions.
- After applying FGSM, predictions frequently change.
- Increasing **epsilon** increases attack strength.
- Even very small perturbations can fool the model.

This confirms that the model is **not robust against adversarial inputs**.

---

## Key Learning Outcomes

- Implemented FGSM attack in PyTorch
- Built ML‑powered REST API using FastAPI
- Integrated frontend with backend using Next.js
- Demonstrated adversarial vulnerability in neural networks
- Gained hands‑q

---

## Screenshots

Screenshots included:

- Swagger UI endpoint testing
- Backend running locally
- Frontend UI interaction
- Successful adversarial attack results

---

## Notes

- Dataset files are not included as instructed.
- Only output screenshots and results are provided.
- External libraries are used with proper attribution.

---

## Conclusion

This project successfully demonstrates how adversarial attacks like FGSM can manipulate AI model predictions. It highlights the importance of robustness and security in deploying machine learning systems in real‑world applications.
