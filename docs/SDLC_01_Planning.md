# SDLC Phase 1: Planning Report (Dengue Outbreak Project)

## 1. Executive Summary
This report outlines the planning phase for the "Dengue Outbreak" national response system. The objective is to build a **superfast, scalable, and cost-effective** web application capable of serving the population of Bangladesh using **high-performance VPS infrastructure** and the **Laravel Ecosystem**.

## 2. Project Scope
*   **Target Audience:** Citizens of Bangladesh (170M+), Doctors, and Healthcare Providers.
*   **Scale:** National level (Division -> District -> Thana -> Union).
*   **Core Modules:** 
    1.  AI Symptom Checker (Mass Screening).
    2.  Digital Health Record (History Tracking).
    3.  Telemedicine Platform (Video Consultation).
    4.  Real-time Outbreak Mapping (GIS).

## 3. Feasibility Study

### 3.1. Technical Feasibility (Laravel + Octane)
*   **Challenge:** Handling high concurrency (e.g., 10k+ req/sec) during outbreaks.
*   **Solution Strategy:**
    *   **Architecture:** **Modular Monolith** using **Laravel Octane** (Swoole/RoadRunner) to keep the app in memory, eliminating boot overhead.
    *   **Infrastructure:** **Docker Swarm** on powerful **Bare Metal VPS** (e.g., Hetzner/DigitalOcean) for raw performance per dollar.
    *   **Latency:** Local or regional Data Centers to serve content <50ms.
*   **Verdict:** Highly Feasible. Modern PHP matches Node.js performance for these workloads.

### 3.2. Operational Feasibility
*   **Talent Pool:** Bangladesh has a vast community of skilled Laravel developers, making hiring easier and more affordable than finding Go/Rust experts.
*   **Adoption:** PWA (Progressive Web App) focus ensures functionality on low-end Android devices common in rural areas.
*   **Verdict:** High operational success probability.

### 3.3. Economic Feasibility (Cost-Effectiveness)
*   **Infrastructure Savings:** Switching from AWS ($0.09/GB bandwidth) to VPS (Unmetered/High Bandwidth) reduces operating costs by **~70-80%**.
*   **Development Costs:** Faster development with Laravel's ecosystem (Auth, Queues, Admin Panel) reduces "Time to Market" and engineering salaries.
*   **ROI:** Massive reduction in hospital burden vs. very low monthly maintenance cost.

## 4. Resource Planning

### 4.1. Technology Stack (Optimized for Cost & Speed)
*   **Frontend:** **Next.js** (SSR/SEO) or **Vue.js** (Nuxt).
*   **Backend:** 
    *   **Core:** **Laravel 10+** with **Octane**.
    *   **AI Service:** **Python** (FastAPI) for ML inference.
*   **Database:**
    *   **Primary:** **PostgreSQL** (scalable open-source).
    *   **Cache:** **Redis** (critical for session/counter speed).
    *   **Search:** **Meilisearch** (lighter/cheaper alternative to Elasticsearch).

### 4.2. Team Structure (Lean & Local)
*   **Squad A (Core Platform):** 1 Tech Lead, 3 Laravel Developers.
*   **Squad B (Frontend):** 2 React/Vue Developers.
*   **Squad C (DevOps/AI):** 1 DevOps (Docker/VPS focus), 1 ML Engineer.
*   **Why this structure?** Easier to scale the team with local talent availability.

## 5. Timeline (Rapid Rollout)
*   **Week 1-2:** MVP Development (Auth, Basic Registration, Symptom Logic).
*   **Week 3:** Pilot in Dhaka North (High density zone).
*   **Week 4:** Stress Testing (using `k6` to simulate 100k users) & Optimization.
*   **Week 5:** National Launch.

## 6. Risk Management
| Risk | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **Server Overload** | Critical | **Load Balancer (Nginx)** spreading traffic across multiple VPS nodes. |
| **DDoS Attacks** | High | **Cloudflare** (Free Tier) in front of the VPS. |
| **Data Loss** | Critical | Automated daily backups to S3-compatible storage (Backblaze B2 - cheaper). |
