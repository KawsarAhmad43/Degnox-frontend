# Project Folder Architecture Report
**Project:** Dengue Outbreak National Response
**Pattern:** Modular Monolith (Laravel + Next.js Monorepo)

## 1. Executive Summary
This report defines the file structure for the National Dengue Response system. We utilize a **Monorepo** approach to keep Backend, Frontend, AI Service, and Infrastructure code in sync. The backend follows a **Domain-Driven Design (DDD)** approach within Laravel, strictly separating features into "Modules" to enforce the **Modular Monolith** architecture.

## 2. Root Directory Structure
The root folder is the entry point for the entire engineering team.

```text
/dengue-outbreak-monorepo
├── /backend            # Laravel (API & Core Logic)
├── /frontend           # Next.js (PWA & User Interface)
├── /ai_service         # Python (FastAPI + ML Model) [NEW]
├── /infrastructure     # Docker, Nginx, Terraform config
├── /docs               # Architecture & Requirement documentation
├── docker-compose.yml  # Local Development Orchestration
└── README.md           # Setup Guide
```

---

## 3. Backend Architecture (Laravel) `[ /backend ]`
Instead of the default Laravel structure (where all controllers are in one folder), we use a **Module-based** structure. Each business domain (Auth, Appointment, Symptom) is self-contained.

### 3.1. Directory Tree
```text
/backend
├── app
│   ├── Modules                 # CORE ARCHITECTURE CHANGE
│   │   ├── Auth                # "Identity" Module
│   │   │   ├── Controllers     # API Endpoints
│   │   │   ├── DTOs            # Data Transfer Objects (Strict Inputs)
│   │   │   ├── Services        # Business Logic
│   │   │   ├── Models          # Eloquent Models (User)
│   │   │   └── Routes          # api.php specific to Auth
│   │   │
│   │   ├── Assessment          # "AI & Symptom" Module
│   │   │   ├── Controllers
│   │   │   ├── Jobs            # Async Queue Workers (AI Processing)
│   │   │   ├── Services        # SymptomAnalysisService
│   │   │   └── Models          # MedicalSession, SymptomLog
│   │   │
│   │   └── Telemedicine        # "Booking" Module
│   │       ├── Controllers
│   │       ├── Events          # WebSocket Events (AppointmentBooked)
│   │       ├── Services        # BookingService
│   │       └── Models          # Doctor, Appointment
│   │
│   └── Core                    # Shared Utilities (Traits, Base Classes)
├── config                      # Standard Laravel Config
├── database
│   ├── migrations              # Database Schema Definitions
│   └── seeders                 # Fake Data for Testing
└── tests                       # Feature & Unit Tests
```

### 3.2. Why this Structure?
1.  **Isolation:** If we need to rewrite the "Assessment" module in Python later, we can extract just the `app/Modules/Assessment` folder without touching the "Auth" module. This is the "Modular" part of "Modular Monolith".
2.  **Cognitive Load:** A developer working on "Appointments" only looks at the `Telemedicine` folder, not a `Controllers` folder with 50 unrelated files.

---

## 4. Frontend Architecture (Next.js) `[ /frontend ]`
We follow a **Feature-First** architecture in Next.js/React to mirror the backend modules.

### 4.1. Directory Tree
```text
/frontend
├── src
│   ├── app                     # Next.js App Router (Pages & Layouts)
│   │   ├── (auth)              # Route Group: Login, Register
│   │   ├── (dashboard)         # Route Group: Patient Dashboard
│   │   └── assessment          # Assessment Pages
│   │
│   ├── features                # BUSINESS LOGIC (Mirrors Backend Modules)
│   │   ├── auth
│   │   │   ├── components      # LoginForm.tsx
│   │   │   ├── hooks           # useLogin.ts
│   │   │   └── types           # user.ts
│   │   │
│   │   ├── assessment
│   │   │   ├── components      # SymptomChecker.tsx
│   │   │   ├── api             # fetchRiskScore.ts
│   │   │   └── stores          # assessmentStore.ts (Zustand)
│   │   │
│   │   └── telemedicine
│   │       ├── components      # DoctorCard.tsx
│   │       └── hooks           # useAvailableSlots.ts
│   │
│   ├── shared                  # REUSABLE UI (Dumb Components)
│   │   ├── components          # Button, Input, Modal, Card
│   │   ├── lib                 # utils.ts, axios-instance.ts
│   │   └── styles              # global.css (Tailwind)
│   │
│   └── public                  # Static Assets (Images, Icons)
```

### 4.2. Why this Structure?
*   **Feature Co-location:** All code related to "Assessment" (API calls, State, UI) lives in `src/features/assessment`. It prevents "Spaghetti Code" where logic is scattered across `components`, `hooks`, and `pages`.

---

## 5. AI Service Architecture (Python) `[ /ai_service ]`
This folder contains the specialized microservice responsible for ML inference. It is kept simple and focused.

### 5.1. Directory Tree
```text
/ai_service
├── app
│   ├── main.py                 # FastAPI Entry Point (Worker)
│   ├── api                     # Internal Endpoints (Health Check)
│   ├── core                    # Config, Logging
│   ├── models                  # Pydantic Schemas (Input Validation)
│   └── services
│       └── predictor.py        # Logic to load ONNX model & run inference
├── ml_models
│   ├── risk_classifier_v1.onnx # The Trained Model (Binary File)
│   └── metadata.json           # Model Version Info
├── tests                       # PyTest Tests
├── Dockerfile                  # Python-specific Docker build
└── requirements.txt            # Dependencies (FastAPI, ONNX Runtime, Redis)
```

### 5.2. purpose
*   **Separation:** Data Scientists can work in `/ai_service/ml_models` without breaking the PHP application.
*   **Runtime:** This folder gets built into its own lightweight Docker container, optimized for math operations (not web serving).

---

## 6. Infrastructure `[ /infrastructure ]`
This folder holds the "Instructions" for our servers.

```text
/infrastructure
├── docker
│   ├── php                     # Dockerfile for Laravel Octane
│   ├── nginx                   # Nginx Config (Load Balancer)
│   ├── python                  # Base image related to AI service
│   └── node                    # Dockerfile for Next.js
├── k8s                         # Kubernetes Manifests (Production)
└── terraform                   # IaC Scripts (VPS Provisioning)
```

## 7. Conclusion
This Folder Architecture is the physical manifestation of our **System Design**.
*   **Monorepo** = Unified Team.
*   **Backend Modules** = Modular Monolith.
*   **Frontend Features** = Scalable UI Development.
*   **AI Service** = Specialized Compute.

By strictly following this structure, we ensure the codebase remains clean even as we scale to millions of users.
