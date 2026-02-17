# Project Requirements: Dengue History & Consultation System

## 1. Introduction
The purpose of this project is to develop a comprehensive web application for tracking personal dengue history, providing AI-driven initial diagnosis, and facilitating doctor consultations. The system aims to assist doctors in diagnosis by providing historical data and to reduce hospital overcrowding by filtering non-critical cases through AI prediction.

## 2. Problem Statement
*   **Lack of Historical Data:** Doctors often lack a patient's complete dengue history (frequency of infection, severity), which is crucial for diagnosis.
*   **Hospital Overcrowding:** Hospitals are often crowded with patients who may not be in critical condition, preventing critical patients from receiving timely care.
*   **Accessibility:** Patients need an easy way to get initial advice and professional consultation without immediately visiting a hospital.

## 3. Key Features & Functional Requirements

### 3.1. Dengue History Tracking
*   **Personal Health Record:** Users can track their dengue history, including infection dates, severity, and recovery time.
*   **Benefit:** Provides doctors with a clear history to aid in diagnosis and treatment planning.

### 3.2. AI-Driven Prediction & Health Assessment
*   **Symptom Session:** Users can create a "session" when they feel unwell, logging symptoms and duration.
*   **Co-morbidity Tracking:** Users can flag pre-existing conditions (e.g., kidney disease, recent injuries) which significantly impact dengue treatment.
*   **AI Analysis:** The system analyzes reported symptoms and history to predict the likelihood of dengue and the severity level (Safe vs. Critical).
*   **Recommendation:** Immediate automated suggestions based on the AI assessment (e.g., "Stay hydrated" vs. "Seek immediate care").

### 3.3. Remote Doctor Consultation
*   **Consultation Booking:** Patients identified as "Positive" or "Risk" by the AI can book appointments with available doctors.
*   **Location-Based Matching:** Patients are shown doctors available in their vicinity or relevant to their location.
*   **Scheduling:** Doctors provide available time slots; patients select a preferred time.
*   **Live Video Meeting:** Consultations are conducted via live video links (e.g., Google Meet integration).
*   **Payment Integration:** Patients are charged a minimum consultation fee during the booking process to confirm the appointment.

### 3.4. Doctor Dashboard
*   **Dedicated Interface:** Doctors have a separate dashboard to manage their profiles, availability, and upcoming appointments.
*   **Patient Data Access:** During consultation, doctors can view the patient's symptom session and historical data for informed diagnosis.

## 4. User Roles
*   **Patient:** Registers, logs symptoms, views history, gets AI predictions, books consultations.
*   **Doctor:** Sets availability, accepts appointments, conducts video consultations, reviews patient history.
*   **Admin:** Manages platform settings and user content (implied).

## 5. System Flow Summary
1.  **Registration:** User creates an account with personal and location details.
2.  **Assessment:** User enters symptoms and duration into the AI checker.
3.  **Result:** System provides immediate feedback (Safe/Critical/Positive).
4.  **Action:**
    *   *If Safe:* User follows home care advice.
    *   *If Critical/Positive:* User is prompted to book a doctor recommended by the system.
5.  **Consultation:** User pays fee -> Books slot -> Attends video call.

## 6. National Scale & Non-Functional Requirements
### 6.1. Scalability & Performance
*   **User Base:** The system must support millions of active users across Bangladesh, especially during peak dengue seasons (monsoon).
*   **Concurrency:** Capable of handling 100,000+ concurrent users for symptom checking and result generation.
*   **Auto-scaling:** Infrastructure must automatically scale up/down based on traffic load to maintain cost-efficiency.

### 6.2. Localization & Inclusivity
*   **Language Support:** Full support for Bangla (native) and English is mandatory to reach both rural and urban populations.
*   **Voice Inputs:** (Future Scope) Allow voice-based symptom reporting for users with lower literacy.

### 6.3. Accessibility (Rural Focus)
*   **Low Bandwidth Optimization:** The web app must accurate function on 2G/3G networks common in rural areas.
*   **Offline Mode:** Basic symptom checking logic should work offline or with intermittent connectivity, syncing data when online.
*   **Device Compatibility:** Optimized for low-end smartphones and legacy browsers.

### 6.4. Data Security & compliance
*   **Health Data Privacy:** All medical records must be encrypted at rest and in transit.
*   **National Compliance:** Adhere to Bangladesh ICT Act and digital health guidelines for data sovereignty.

