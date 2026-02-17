# SDLC Phase 2: Analysis Report (Dengue Outbreak Project)

## 1. Executive Summary
This analysis focuses on delivering **standard logic** and **optimized performance** using the chosen Laravel stack. We analyze data flows to ensure the system handles national load without breaking the bank.

## 2. Requirement Modeling

### 2.1. Functional Decomposition & Performance Goals
| Module | Function | Performance Goal (Laravel Octane) |
| :--- | :--- | :--- |
| **Auth** | Login/OTP | < 100ms (In-Memory Session) |
| **Assessment** | Symptom Analysis | < 300ms (Async Queue) |
| **History** | Fetch Reports | < 200ms (Redis Caching) |
| **Doctor List**| Geo-Search | < 150ms (PostGIS Index) |
| **Lab Reports**| Image Upload (CBC/NS1) | < 2s (Async S3/MinIO Upload) |

## 3. Data Modeling (Entity Relationship)

### 3.1. Core Entities
*   **User:** ID (UUID), Phone (Index), Name, GeoHash, **DengueHistoryCount** (0-4).
*   **MedicalSession:** ID, UserID, Symptoms(JSON), RiskScore, **LabReports** (JSON), CreatedAt.
*   **Doctor:** ID, Specialization, ActiveStatus.
*   **Appointment:** ID, UserID, DoctorID, TimeSlot, Status.

### 3.2. Optimization in Data Schema
*   **Denormalization:** For high-traffic reads (e.g., "Outbreak Heatmap"), we store pre-calculated counts in Redis/Database rather than running `SELECT COUNT(*)` on millions of rows.
*   **Indexing:** Heavy use of Composite Indexes on `[Division, District]` to filter data instantly.
*   **Cold Storage:** Move data older than 2 years to a separate "Archive Table" to keep the main tables lean and fast.

## 4. Process Modeling (Data Flow)

### 4.1. Fast-Path Symptom Checking (Async Optimization)
1.  **Ingest:** User submits symptoms -> Laravel Endpoint.
2.  **Dispatch:** Request is immediately validated and pushed to a **Redis Queue** (Laravel Horizon). Cost: 10ms.
3.  **Response:** User sees "Analyzing..." (Immediate Feedback).
4.  **Process:** Worker (running in background) calculates risk score / calls AI Service.
5.  **Notify:** Result is pushed back to User via **Laravel Reverb (WebSockets)** or Polling.
*   *Why this flow?* The heavy lifting (AI processing) doesn't block the web server, allowing it to handle thousands of incoming requests.

## 5. Performance Bottleneck Analysis (Laravel Context)
| Bottleneck | Scenario | Optimized Solution |
| :--- | :--- | :--- |
| **N+1 Query** | Fetching doctors with their ratings. | **Eager Loading (`with()`)** in Eloquent to fetch all data in 2 queries instead of N+1. |
| **Boot time** | Loading framework for every request. | **Laravel Octane** keeps the app bootstrapped in RAM, removing this overhead completely. |
| **Media** | Serving logic for images/videos. | **Cloudflare CDN** handles 99% of bandwidth; Server only serves API JSON. |

## 6. AI Recommendation Engine Analysis

### 6.1. Logic Flow (The "Brain")
*   **Input:** User Symptoms + Duration + Pre-existing Conditions + Location (Dengue Hotspot?).
*   **Process:**
    1.  **Rule-Based Filter:** Immediate flag for critical signs (e.g., "Bleeding", "Unconscious").
    2.  **ML Inference:** If no critical signs, pass data to Python Service to predict probability (0-100%).
*   **Output:**
    *   **Green (Home Care):** Probability < 20%. Advice: "Drink fluids, take Paracetamol."
    *   **Yellow (Telemedicine):** Probability 20-70%. Advice: "Book Video Consultation."
    *   **Red (Hospital):** Probability > 70% OR Critical Signs. Advice: "Go to Hospital immediately."

