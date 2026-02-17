# Requirement Analysis: Dengue History & Consultation System

## 1. Actors and Roles

### 1.1. Patient (User)
*   **Description:** Individuals who use the app to track their health, get AI assessments, and consult with doctors.
*   **Key Goals:**
    *   Monitor personal dengue history.
    *   Get immediate feedback on symptoms.
    *   Consult a doctor remotely without visiting a crowded hospital.
    *   Manage personal profile and medical records.

### 1.2. Doctor
*   **Description:** Medical professionals who provide consultations via the platform.
*   **Key Goals:**
    *   View patient history and current session data before/during consultation.
    *   Manage appointment availability.
    *   Conduct video consultations.
    *   Recommend diagnosis and treatment plans.

### 1.3. System (AI & Backend)
*   **Description:** The automated component responsible for analysis and data management.
*   **Responsibilities:**
    *   Analyze symptoms to predict risk levels (Safe/Critical).
    *   Match patients with appropriate doctors based on location/specialty.
    *   Handle payments and appointment scheduling.

## 2. Use Case Analysis

### 2.1. Symptom Checking & AI Prediction
**Actor:** Patient
**Precondition:** User is logged in.
**Flow:**
1.  Patient selects "Start Health Assessment".
2.  Patient enters symptoms (fever, rash, pain, etc.) and duration.
3.  Patient flags any co-morbidities (diabetes, kidney issues, recent injury).
4.  **System Action:** AI model analyzes inputs against dengue patterns.
5.  **Output:** System displays risk level:
    *   **Safe:** "Monitor at home. Stay hydrated."
    *   **Warning:** "Consult a doctor online."
    *   **Critical:** "Visit nearest hospital immediately."

### 2.2. Tracking Dengue History
**Actor:** Patient, System
**Flow:**
1.  System automatically saves every assessment session.
2.  Patient views "History" tab to see timeline of infections/assessments.
3.  System highlights recurring infections or patterns of severity.
4.  **Benefit:** Doctor accesses this history during consultation for better diagnosis.

### 2.3. Doctor Consultation Booking
**Actor:** Patient
**Precondition:** AI Result is "Warning" or "Critical" (or user choice).
**Flow:**
1.  Patient clicks "Book Consultation".
2.  System shows list of available doctors (filtered by location).
3.  Patient selects a doctor and a time slot.
4.  System requests payment (Integrated Payment Gateway).
5.  Patient completes payment.
6.  System confirms booking and generates a video meeting link (Google Meet).

## 3. System Flow Diagrams

### 3.1. High-Level Process Flow
```mermaid
graph TD
    A[Start] --> B[Login/Register]
    B --> C{Dashboard}
    C -->|Check Symptoms| D[Enter Symptoms & Duration]
    C -->|View History| E[Past Records]
    D --> F[AI Analysis]
    F --> G{Risk Level?}
    G -->|Low Risk| H[Home Care Advice]
    G -->|High Risk| I[Recommendation: Consult Doctor]
    I --> J[Select Doctor & Slot]
    J --> K[Make Payment]
    K --> L[Video Consultation]
    L --> M[Prescription/Advice]
    M --> E
```

### 3.2. Data Flow (Patient History)
```mermaid
sequenceDiagram
    participant Patient
    participant System
    participant Doctor
    
    Patient->>System: Report Symptoms (Session)
    System->>System: Save to History DB
    System->>Patient: Show AI Prediction
    Patient->>System: Book Appointment
    System->>Doctor: Notify New Appointment
    Doctor->>System: Request Patient History
    System->>Doctor: Provide Symptom Logs & Past Dengue Records
    Doctor->>Patient: Conduct Diagnosis (Video)
```

## 4. System Architecture (National Scale Strategy)

### 4.1. Infrastructure Design
*   **Cloud-Native Microservices:** Decompose the application into independent services (Auth, Assessment, Consultation, Notification) to allow independent scaling.
*   **Load Balancing:** Use Application Load Balancers (ALB) to distribute traffic across multiple instances to prevent server overload.
*   **CDN (Content Delivery Network):** Serve static assets (JS, CSS, Images, Maps) via a CDN with local edge locations to reduce latency for users across Bangladesh.

### 4.2. Database Strategy
*   **Sharding:** Partition the patient database by geographic region (Division/District) to manage massive datasets efficiently.
*   **Read Replicas:** Implement read replicas for the generic educational content and doctor lists to reduce load on the primary database.
*   **Caching:** Use Redis/Memcached for high-frequency queries (e.g., doctor availability, login sessions).

### 4.3. High Availability & Disaster Recovery
*   **Multi-Zone Deployment:** Deploy critical services across multiple availability zones to ensure uptime even if one data center fails.
*   **Automated Backups:** Daily encrypted backups of patient history to secure storage.

