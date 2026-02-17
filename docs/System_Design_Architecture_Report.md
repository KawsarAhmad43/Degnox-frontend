# System Design Architecture Analysis Report: Dengue Outbreak Response Logic

**Version:** 1.0
**Status:** Approved for Implementation
**Architect:** Senior Systems Engineer (AI)

## 1. Architecture Overview
To meet the stringent requirements of **Cost Effectiveness**, **High Availability**, and **National Scale**, we have selected a **Modular Monolith Architecture** hosted on a **High-Performance VPS Cluster**.

### 1.1. Why Modular Monolith?
*   **Definition:** A single deployable unit (Monolith) internally structured into strict, independent modules (Auth, Assessment, Telemedicine).
*   **Justification:**
    *   **Latency:** Eliminates network calls between services (e.g., Auth -> User Profile), resulting in faster response times compared to Microservices.
    *   **Complexity:** Removes the need for complex Service Mesh, Distributed Tracing, and Event Buses in the early stages.
    *   **Scalability:** Can be easily scaled horizontally by running multiple copies of the Monolith behind a Load Balancer.

## 2. High-Level Design (HLD)

### 2.1. System Context Diagram (C4 Level 1)
```mermaid
graph TD
    User[Citizen / Patient] -->|HTTPS/443| LB[Load Balancer (Nginx)]
    Doctor[Healthcare Provider] -->|HTTPS/443| LB
    Admin[Ministry of Health] -->|VPN/Private| LB
    
    LB -->|Round Robin| AppCluster[App Cluster (Laravel Octane)]
    
    subgraph "Private Network (VPS Cluster)"
        AppCluster -->|Read/Write| PrimaryDB[(Postgres Primary)]
        AppCluster -->|Read Only| ReplicaDB[(Postgres Replica)]
        AppCluster -->|Cache/Queue| Redis[(Redis Cluster)]
        AppCluster -->|Prediction| AI_Engine[Python AI Service]
    end
    
    AppCluster -->|SMS/OTP| Gateway[SMS Gateway (CommProvider)]
```

### 2.2. Component Diagram
1.  **Web Client (PWA):** Next.js application served via CDN. Logic runs on user device (Offline Support).
2.  **API Gateway (Nginx):** Handles SSL Termination, Rate Limiting (DDOS protection), and Static Asset Caching.
3.  **Application Core:** Laravel 10 running on **Octane (Swoole)**.
    *   *Auth Module:* Sanctum based token management.
    *   *Symptom Module:* Async processing of reports.
    *   *Booking Module:* Real-time slot management.

## 3. Low-Level Design (LLD)

### 3.1. Database Schema (Postgres)
**Optimization:** We use **UUIDs** for Primary Keys to prevent enumeration attacks and allow easy data merging from different shards in the future.

#### Table: `users`
*   `id` (UUID, PK)
*   `phone` (VARCHAR, Index, Unique)
*   `password_hash` (VARCHAR)
*   `geo_division` (VARCHAR, Index) - *For regional sharding.*
*   `role` (ENUM: 'patient', 'doctor', 'admin')
*   `previous_infection_count` (INT) - *Crucial for Secondary Infection Risk.*

#### Table: `medical_sessions`
*   `id` (UUID, PK)
*   `user_id` (UUID, FK)
*   `symptoms` (JSONB) - *Stores dynamic symptom list without schema changes.*
*   `risk_score` (FLOAT) - *0.0 to 1.0*
*   `ai_confidence` (FLOAT)
*   `location` (GEOMETRY) - *PostGIS Point*

#### Table: `medical_reports`
*   `id` (UUID, PK)
*   `session_id` (UUID, FK) - *Linked to specific assessment.*
*   `file_url` (VARCHAR) - *S3/MinIO Path*
*   `report_type` (ENUM: 'CBC', 'NS1', 'IGM')
*   `extracted_platelet_count` (INT) - *OCR Result (Optional)*

#### Table: `appointments`
*   `id` (UUID, PK)
*   `doctor_id` (UUID, FK)
*   `patient_id` (UUID, FK)
*   `slot_time` (TIMESTAMP, Index)
*   `status` (ENUM: 'scheduled', 'completed', 'cancelled')

### 3.2. API Design Strategy
*   **Standard:** RESTful JSON.
*   **Response Envelope:**
    ```json
    {
      "success": true,
      "data": { ... },
      "meta": { "latency_ms": 12 }
    }
    ```
*   **Pagination:** Cursor-based pagination (not Offset) for infinite scrolling performance.

## 4. Infrastructure Design (VPS Cluster)

### 4.1. Topology
We utilize a **3-Tier Architecture** deployed on **Docker Swarm**.

*   **Tier 1: Ingress (Load Balancer)**
    *   *Resource:* 1x VPS (2 vCPU, 4GB RAM).
    *   *Role:* Nginx Reverse Proxy.
*   **Tier 2: Application (Compute)**
    *   *Resource:* 3x VPS (4 vCPU, 8GB RAM) - *Scalable*.
    *   *Role:* Laravel Octane Containers. Stateless.
*   **Tier 3: Data (Persistence)**
    *   *Resource:* 1x High-Memory VPS (8 vCPU, 32GB RAM, NVMe).
    *   *Role:* Postgres + Redis.

### 4.2. Orchestration
*   **Tool:** **Docker Swarm** (Managed via Portainer).
*   **Service Definition:** `docker-stack.yml`.
    *   *Visualizer:* Portainer Agent provides a UI to monitor container health across all nodes.

## 5. Scalability & Performance Strategy

### 5.1. The "Octane" Advantage
*   **Traditional PHP:** Boot framework -> Handle Request -> Die. (Latency: ~50ms+ boot).
*   **Laravel Octane:** Boot once -> Handle M Requests in Loop. (Latency: <5ms boot).
*   **Result:** A single VPS can handle **2,000+ requests per second**.

### 5.2. Asynchronous Processing
*   **Pattern:** Fire-and-Forget.
*   **Flow:**
    1.  User submits symptoms.
    2.  API returns "202 Accepted" immediately.
    3.  Job is pushed to **Redis Queue**.
    4.  **Horizon Worker** picks up job, runs AI inference, saves to DB.
    5.  **Reverb (WebSocket)** pushes result to Client.

### 5.3. Caching Strategy
*   **L1 Cache (Redis):** "Hot" data like widely available doctors, educational content.
*   **L2 Cache (CDN):** Cloudflare caches all Images, CSS, JS at the Edge.

## 6. Security Architecture
*   **Network:**
    *   Only Tier 1 (LB) has Public IP.
    *   Tier 2 & 3 communicate via **Docker Overlay Network** (Private Encrypted LAN).
*   **Application:**
    *   **Rate Limiting:** 60 requests/min per IP (Throttle Middleware).
    *   **SQL Injection:** Eloquent ORM prevents raw SQL risks.
    *   **XSS:** Blade/React automatically escapes output.
*   **Data:**
    *   **At Rest:** LUKS Disk Encryption on VPS.
    *   **In Transit:** TLS 1.3 for all connections.

## 7. Conclusion
This architecture provides a robust foundation for a national-scale application. By leveraging **Laravel Octane** on **Bare Metal VPS**, we achieve the performance of a compiled language (Go) with the development speed of a dynamic framework (PHP), all while keeping infrastructure costs **70-80% lower** than an equivalent AWS implementation.

## 8. AI Service Integration Logic

### 8.1. The "Async Handshake" Pattern
To ensure the main application (Laravel) never "hangs" while waiting for a prediction, we use a strictly asynchronous pattern.

```mermaid
sequenceDiagram
    participant User
    participant Laravel (API)
    participant Redis (Queue)
    participant Python (AI Worker)
    participant DB (Postgres)
    participant Reverb (WebSocket)

    User->>Laravel: Submit Symptoms
    Laravel->>Redis: Push Job {symptoms, user_id}
    Laravel-->>User: Return 202 Accepted ("Analyzing...")
    
    loop Background Process
        Python->>Redis: Pop Job
        Python->>Python: Run Inference (ONNX)
        Python->>DB: Save Risk Score
        Python->>Reverb: Publish Event "AssessmentComplete"
    end
    
    Reverb-->>User: Show Result (Safe/Critical)
```

### 8.2. Fallback Mechanism
*   **Circuit Breaker:** If the Python Service is down or Redis is full, the system falls back to a **Rule-Based Logic** (hardcoded in Laravel) to ensure the user gets *some* safety advice, even if it's less precise.
*   **Safety First:** The fallback logic is Pessimistic (errs on the side of caution) to ensure no critical patient is told to stay home.

