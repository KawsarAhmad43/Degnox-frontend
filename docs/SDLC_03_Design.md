# SDLC Phase 3: Design Report (Dengue Outbreak Project)

## 1. Executive Summary
This design prioritizes **Simplicity** and **Cost-Effectiveness**. Instead of over-engineering with microservices, we utilize a **Robust Modular Monolith** architecture deployed on **High-Performance VPS** nodes managed by **Docker Swarm**.

## 2. System Design (Architecture)

### 2.1. Modular Monolith
*   **Why:** Easier to develop, test, and deploy than microservices. Lower latency (function calls instead of network calls).
*   **Structure:**
    *   `Modules/Auth`: User management.
    *   `Modules/Assessment`: Symptom checking logic.
    *   `Modules/Telemedicine`: Appointment booking.
    *   `Modules/Notification`: SMS/Push channels.

### 2.2. Infrastructure (VPS Cluster)
*   **Load Balancer Node (Nginx):** Entry point. Terminates SSL.
*   **App Nodes (x2 - xN):** Running Laravel Octane + Next.js. Stateless. Scalable.
*   **Data Node:** High-RAM VPS running Postgres (Primary) + Redis.
*   **Object Storage:** **MinIO / AWS S3** for storing patient Lab Reports (Images/PDFs).
*   **Orchestration:** **Docker Swarm / Portainer**. Simple management of containers across these nodes.

## 3. Database Design Details

### 3.1. Scalability Strategy
*   **Read/Write Split:**
    *   **Master DB:** Handles all Writes (Registrations, Bookings).
    *   **Read Replica:** Handles heavy read traffic (Doctor Search, Heatmaps).
    *   *Implementation:* Laravel natively supports Read/Write splitting in `database.php` config.

### 3.2. Caching Strategy
*   **Application Cache:** Redis stores Session Data, Configs, and frequent Query Results.
*   **Geo-Spatial:** Location queries are cached by GeoHash grid.

## 4. Security Design (Standard)

### 4.1. Authentication
*   **Sanctum / Passport:** Standard Laravel packages for API Token management.
*   **Role-Based Access Control (RBAC):** Middleware for `Patient`, `Doctor`, `Admin` roles.

### 4.2. Network Security (VPS)
*   **Firewall (UFW):**
    *   *App Nodes:* Only accept HTTP/HTTPS from Load Balancer.
    *   *DB Node:* Only accept connections from App Nodes (Private IP).
*   **SSL:** Let's Encrypt (Free auto-renewal).

## 5. Implementation Guidelines
1.  **Code Quality:** Use `PHPStan` or `Pest` for testing to ensure reliability without a compiled language's safety.
2.  **Deployment:** GitHub Actions -> SSH Key -> `docker stack deploy`.
3.  **Monitoring:** Use **Glances** (Lightweight) or **Prometheus/Grafana** (Standard) to monitor VPS health (CPU/RAM).
