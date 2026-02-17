# Study Guide: Mastering System Design Architecture
**Case Study:** National Dengue Outbreak Response System

## 1. Introduction: The "Meta" Framework
System Design is not about memorizing tools (like Kafka or Kubernetes); it's about **making trade-offs**. To master System Design, you need a structured approach. We will use the **"RESPECT"** framework:

1.  **R**equirements (Functional & Non-Functional)
2.  **E**stimation (Back-of-the-Envelope Math)
3.  **S**torage (Schema & Data Choice)
4.  **P**latform (API & High-Level Design)
5.  **E**xecution (Scaling & Components)
6.  **C**rade-offs (Critical Analysis)
7.  **T**esting (Failure Modes)

---

## 2. Step 1: Requirements (The "What")
Before you draw a single box, you must define the constraints.

### 2.1. Functional Requirements (User Actions)
*   *Base:* Users can check symptoms.
*   *Base:* Users can book doctors.
*   *Adv:* Doctors can view patient history.

### 2.2. Non-Functional Requirements (System Qualities)
*   **Scale:** Support 170M users (Limit: 10% active daily = 17M DAU).
*   **Latency:** < 200ms response time (Superfast).
*   **Availability:** 99.9% uptime (Can't go down during an outbreak).
*   **Cost:** Budget-friendly (No AWS).

---

## 3. Step 2: Estimation (The "Math")
This is where you prove you are a Senior Engineer. We calculate **Capacity** to decide hardware.

### 3.1. Traffic Estimates (QPS)
*   **DAU (Daily Active Users):** 17,000,000 (10% of BD pop).
*   **Requests per User:** 5 (Login, Check Symptom, View Result, Book, View History).
*   **Total Daily Requests:** 17M * 5 = 85,000,000 requests/day.
*   **QPS (Queries Per Second):** 85M / 86400 (seconds in a day) ≈ **1,000 QPS (Average)**.
*   **Peak QPS:** Traffic isn't flat. Peak is usually 5x Average.
    *   **Max Load:** 5,000 QPS.

> **Insight:** 5,000 QPS is high but manageable. A single Laravel Octane server can handle ~2,000 QPS. So, we need roughly **3-5 Servers** (App Nodes). We definitely DON'T need 100 servers.

### 3.2. Storage Estimates
*   **User Profile:** 1KB.
*   **Total Users:** 170M * 1KB = 170 GB.
*   **Medical Record:** 2KB per session.
*   **Growth:** 17M records/day * 2KB = 34 GB/day -> **1 TB/month**.

> **Insight:** 1TB/month is huge. A single Postgres node can hold 2-4TB comfortably, but after 6 months, we will need **Sharding** (splitting data across multiple DB servers).

---

## 4. Step 3: High-Level Design (The "Architecture")
**Decision:** Monolith vs. Microservices?

### The Case for Modular Monolith (Our Choice)
*   **Analogy:** Think of a Monolith like a "Supermarket" (Everything under one roof). Think of Microservices like "Specialty Shops" (Butcher, Baker, etc., spread across town).
*   **Why Monolith wins here:**
    *   **Latency:** In a Monolith, `User` talking to `Appointment` is a function call in memory (nanoseconds). In Microservices, it's a network call (milliseconds).
    *   **Cost:** Running 1 large optimized app is cheaper than running 50 small services with their own overhead (logs, monitoring, storage).

### Diagram Visualization
`[Client]` -> `[Load Balancer]` -> `[App Cluster (Laravel)]` -> `[DB Cluster (Postgres)]`

---

## 5. Step 4: Database Design (The "Brain")
Data is the hardest thing to scale. Code is stateless (easy copy-paste), Data has state (hard to move).

### 5.1. Sharding (Partitioning)
How do we store 10TB of data? We split it.
*   **Strategy:** **Geo-Sharding**.
*   **Logic:** Users in "Dhaka" mainly see Doctors in "Dhaka".
*   **Implementation:**
    *   Shard 1: Dhaka Division.
    *   Shard 2: Chittagong Division.
    *   Shard 3: Rajshahi Division.
*   **Benefit:** Queries for "Doctors near me" only hit 1 shard, keeping it fast.

### 5.2. Indexing
*   **Problem:** Scanning 170M rows takes seconds.
*   **Solution:** Indexes (like the index at the back of a book).
*   **Compound Index:** `CREATE INDEX idx_geo_specialty ON doctors (division, specialization);`
    *   Now Postgres jumps instantly to "Dhaka -> Cardiologist".

---

## 6. Step 5: Scaling Techniques (The "Speed")

### 6.1. Caching (Redis)
*   **Rule:** "Don't ask the Database if you don't have to."
*   **Implementation:**
    *   Store `Doctor List` in Redis.
    *   When user asks, return from RAM (Redis). Latency: < 1ms.
    *   Only on "Booking" do we hit the real DB.

### 6.2. Asynchronous Processing (Queue)
*   **Problem:** AI Symptom Analysis takes 2 seconds. If the user waits, the server thread is blocked. Use 5,000 threads, and the server crashes.
*   **Solution:** **Queues**.
    *   User clicks "Check".
    *   Server says "Received" (10ms) -> Pushes job to Queue.
    *   **Worker Server** (Background) runs the AI.
    *   Server pushes notification "Done!" via WebSocket.
    *   *Result:* The web server never blocks.

---

## 7. Mastery Checklist: How to Apply This?
When you are asked to design ANY system (e.g., "Design Pathao"), follow this:

1.  **Ask Constraints:** How many users? (Determines if you need 1 server or 100).
2.  **Do the Math:** Calculate QPS. If < 1,000, Stick to Monolith. If > 100,000, go Microservices.
3.  **Choose DB:** Relational (SQL) for money/orders. NoSQL (Mongo) for catalogs/logs.
4.  **Optimize:** Add Cache (Redis) for reads. Add Queues (Kafka/RabbitMQ) for writes.
5.  **Fail-Safe:** What if the DB crashes? (Add Replica). What if the region goes down? (Add Multi-Zone).

**Final Thought:** Great architecture is not about complexity; it's about **Simplicity that scales**.
