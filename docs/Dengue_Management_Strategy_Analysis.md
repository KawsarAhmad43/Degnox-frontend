# Dengue Management Strategy Analysis: The "Digital Triage" Protocol
**Objective:** Eliminate Hospital Overcrowding via Precision Triage.

## 1. The Core Problem
During an outbreak, hospitals collapse not because of the *number of patients*, but because of the *number of panic-visits*.
*   **Fact:** 80-90% of Dengue cases are mild and require *only* fluid management and monitoring.
*   **Problem:** These 90% rush to the hospital out of fear, blocking beds for the 10% who are actually dying.
*   **Solution:** We act as a **Digital Gatekeeper**, filtering patients *before* they leave their homes.

---

## 2. The Strategy: Two-Stage Triage Filter
We do not ask one question. We ask two distinct questions to categorize every user into one of three buckets.

### Stage 0: Risk Profiling (The History Check)
*   **Question:** "Have you had Dengue before?"
*   **Logic:**
    *   **Yes (Counts > 0):** High Risk of *Secondary Infection* (Antibody Dependent Enhancement). Base Risk Score starts at 20%.
    *   **No:** Standard Base Risk.

### Stage 1: The Diagnosis Filter ("Is it Dengue?")
*   **Question:** Does the user likely have the virus?
*   **Logic:**
    *   *Input:* Fever Duration (Days), Symptoms (Headache, Eye Pain, Joint Pain), **Geo-Location** (Is user in a Red Zone?).
    *   *Model:* **Binary Classifier A (Dengue/Not-Dengue)**.
*   **Outcome:**
    *   **No:** "It is likely Viral Fever. Rest at home." -> **Exit**.
    *   **Yes:** Proceed to Stage 2.

### Stage 2: The Severity Filter ("Is it Dangerous?")
*   **Question:** Is the patient developing "Dengue Shock Syndrome" (DSS)?
*   **Logic:**
    *   *Input:* **Warning Signs** (Persistent Vomiting, Abdominal Pain, Mucosal Bleeding, Lethargy), **Vitals** (Pulse Pressure < 20mmHg), **Lab Data** (Rapid Platelet Drop).
    *   *Model:* **Binary Classifier B (Severe/Mild)**.
*   **Outcome:**
    *   **Mild:** "You have Dengue, but you are SAFE." -> **Home Care Protocol**.
    *   **Severe:** "You are entering the Critical Phase." -> **Hospital Admission**.

---

## 3. The Action Plans (Recommendation Engine)

### Plan A: "The Digital Ward" (Home Care)
**Target:** Mild Dengue Patients (The 90%).
**Goal:** Keep them *out* of the hospital safely.
**Features:**
1.  **Hydration Tracker:** App forces user to log 3L of water daily.
2.  **Vitals Log:** User inputs Temperature and (if available) BP every 4 hours.
3.  **Daily Check-in:** App asks "Do you have any new Warning Signs?" every morning.
4.  **Platelet Graph:** User uploads CBC report photo; App extracts Platelet count (OCR) and plots a trend line. If it drops too fast, trigger Plan C.

### Plan B: "The Validator" (Telemedicine)
**Target:** Unclear Cases / Moderate Risk.
**Goal:** Validated filtering.
**Action:**
*   User is marked "Yellow".
*   App connects them to a Doctor via Video Call within 10 minutes.
*   Doctor makes the final call: "Stay Home" or "Go to Hospital".

### Plan C: "The Lifeline" (Hospital Admission)
**Target:** Critical / Shock Syndrome Patients (The 10%).
**Goal:** Immediate Life Support.
**Action:**
1.  **Red Alert:** Full screen warning.
2.  **Map:** Shows nearest hospital with *available Oxygen/ICU beds*.
3.  **Fast Track:** Generates a QR Code "Admit Me" token so the hospital knows a critical patient is incoming.
4.  **Digital Lab Journal:** "Upload your CBC/NS1 Report". The app extracts the Platelet Count via OCR and shares the trend line with the destination hospital.

---

## 4. Technical Implementation Models

### Model A: Diagnosis Classifier
*   **Algorithm:** **XGBoost**.
*   **Training Data:** 5 Years of historical case data (Symptoms + Location + Result).
*   **Reasoning:** Determining "Dengue vs Viral" is a pattern recognition problem based on location and symptom clusters.

### Model B: Severity Classifier
*   **Algorithm:** **Random Forest / Rule-Based Hybrid**.
*   **Training Data:** Vital signs + Warning Signs.
*   **Reasoning:** Severity is often defined by *thresholds* (e.g., Pulse Pressure < 20). A Rule-Based layer ensures we strictly follow WHO guidelines for "Severe Dengue".

---

## 5. Summary
## 6. The Feedback Loop (Adherence Tracking)
We monitor if the patient is *actually following* Plan A.

*   **Logic:** The system tracks "Compliance Rate" (e.g., "User followed 80% of hydration advice").
*   **Utility:**
    1.  **For the Doctor:** When the patient eventually visits via Telemedicine, the doctor sees: "Patient has been dehydrated for 2 days despite warnings."
    2.  **For the User:** Daily reminders ("You missed your fluid goal yesterday").
*   **Note:** This tracking is separate from the "Dengue Prediction". A patient's refusal to drink water doesn't change their *Diagnosis*, but it alerts the system to nag them for safety.

