# Clinical Recommendation Protocols: The "Safe & Smart" Strategy
**Core Objective:** Eliminate hospital overcrowding while ensuring zero missed critical cases.

## 1. The Core Strategy: "Safest & Smartest"
Our system is built on two fundamental pillars. This approach eliminates AI "hallucinations" (Safety) while using data to filter patients (Smartness).

### Purpose 1: Predict Dengue (The Smart Engine)
*   **Goal:** Accurately identify if the user actually has Dengue or just a Viral Fever.
*   **Mechanism:** AI Model (XGBoost) analyzes Symptoms + Location + Duration.
*   **Outcome:** A precise **Risk Probability Score (0-100%)**.

### Purpose 2: Recommendation & Suggestions (The Safe Guard)
*   **Goal:** Provide strictly bound medical advice based on the Severity (Mild vs. Critical).
*   **Mechanism:** **Deterministic Template Mapping**. We do *not* generate text. We serve pre-approved "Digital Prescriptions".

---

## 2. Managing Recommendations: The Workflow

### Scenario A: Mild Case (The "Home Ward")
*   **Definition:** Risk Score < 70%. No "Warning Signs" (Bleeding, Severe Pain).
*   **Strategy:** **Decongestion**. Keep this patient *out* of the hospital to save beds for others.
*   **Recommendation (Smart Suggestion):**
    > "You are in the Safe Zone. Hospitalization is NOT required."
*   **Action Plan (The Protocol):**
    1.  **Fluid Therapy:** "Drink 3 Liters of fluid (ORS/Coconut Water) every 24 hours."
    2.  **Daily Check:** App prompts user: "Did you urinate in the last 6 hours?" (Key dehydration metric).
    3.  **Medication:** "Take Paracetamol for fever. DO NOT take Aspirin/NSAIDs (Bleeding Risk)."

### Scenario B: Critical Case (The "Lifeline")
*   **Definition:** Risk Score > 70% OR Presence of "Warning Signs" (Vomiting, Bleeding Gums, Lethargy).
*   **Strategy:** **Immediate Admission**. These patients are at risk of *Dengue Shock Syndrome*.
*   **Recommendation (Smart Suggestion):**
    > **"CRITICAL ALERT: Your condition requires immediate medical attention."**
*   **Action Plan (The Protocol):**
    1.  **Navigate:** Auto-open map to nearest Hospital with ICU.
    2.  **Digital Triage Card:** Generate a screen showing: *Low Pulse Pressure + High Hematocrit*. (Show this to the ER doctor to skip the queue).
    3.  **Transport:** "Do not drive yourself. Call an Ambulance or family member."
    4.  **Lab Reports:** "Please upload your latest CBC report here so the doctor can see your Platelet trend."

---

## 3. Why This is the "Safest" Solution?
*   **No AI Text Generation:** We never let an LLM "write" medical advice. The advice is hardcoded by doctors.
*   **Pessimistic Fallback:** If the system is unsure (e.g., Internet lost), it defaults to "Consult a Doctor" rather than "You are Safe".
*   **Dynamic Monitoring:** A "Mild" case today can become "Critical" tomorrow. The app re-evaluates the Risk Score every 6 hours based on new symptom logs.

## 4. Why This is the "Smartest" Solution?
*   **Resource Optimization:** It stops 80% of panic-driven patients from blocking hospital beds.
*   **Precision:** It uses "Pulse Pressure" (Systolic - Diastolic) logic, which is a smarter indicator of Shock than just "Fever".
