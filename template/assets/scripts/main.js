
document.addEventListener('DOMContentLoaded', () => {
    // Registration Step 2-3 Logic
    const btnContinueStep2 = document.getElementById('btn-continue-step2');
    const btnBackStep3 = document.getElementById('btn-back-step3');
    const btnFinishStep3 = document.getElementById('btn-finish-step3');
    const stepIdentity = document.getElementById('step-identity');
    const stepSecurity = document.getElementById('step-security');
    const successModal = document.getElementById('success-modal');

    // Update stepper
    const step2Indicator = document.getElementById('step-2-indicator'); // You might need to add IDs to stepper circles
    const step3Indicator = document.getElementById('step-3-indicator');

    // Elements for dynamic updates
    const progressBarFill = document.getElementById('progress-bar-fill');
    const progressText = document.getElementById('progress-text');
    const stepTitle = document.getElementById('step-title');

    // Helper to update progress
    const updateProgress = (width, text, title) => {
        if (progressBarFill) {
            progressBarFill.classList.remove('w-1/3', 'w-2/3', 'w-full');
            progressBarFill.classList.add(width);
        }
        if (progressText) progressText.textContent = text;
        if (stepTitle) stepTitle.textContent = title;
    };

    // Step 1 -> Step 2
    if (btnNextStep1 && stepPersonal && stepIdentity) {
        btnNextStep1.addEventListener('click', () => {
            stepPersonal.classList.add('hidden');
            stepIdentity.classList.remove('hidden');

            // Visuals
            updateProgress('w-2/3', '66% Complete', 'Step 2: Identity Verification');

            if (step2Indicator) {
                step2Indicator.classList.remove('text-slate-400', 'dark:text-slate-600');
                step2Indicator.classList.add('text-primary');
            }
            // Scroll to top
            window.scrollTo(0, 0);
        });
    }

    // Step 2 -> Step 1 (Back)
    if (btnBackStep2 && stepPersonal && stepIdentity) {
        btnBackStep2.addEventListener('click', () => {
            stepIdentity.classList.add('hidden');
            stepPersonal.classList.remove('hidden');

            // Visuals
            updateProgress('w-1/3', '33% Complete', 'Step 1: Personal Details');

            if (step2Indicator) {
                step2Indicator.classList.add('text-slate-400', 'dark:text-slate-600');
                step2Indicator.classList.remove('text-primary');
            }
            window.scrollTo(0, 0);
        });
    }

    // Step 2 -> Step 3
    if (btnContinueStep2 && stepIdentity && stepSecurity) {
        btnContinueStep2.addEventListener('click', () => {
            stepIdentity.classList.add('hidden');
            stepSecurity.classList.remove('hidden');

            // Update Stepper Visuals
            if (step2Indicator && step3Indicator) {
                // Mark step 2 as complete (or inactive) and step 3 as active
                step2Indicator.classList.remove('bg-primary', 'text-white');
                step2Indicator.classList.add('bg-primary', 'text-white'); // Keep it colored or change style to checkmark

                step3Indicator.classList.remove('border-slate-200', 'text-slate-400', 'border-2');
                step3Indicator.classList.add('bg-primary', 'text-white');
                step3Indicator.classList.add('text-white');
            }

            // Update Progress Bar & Text
            if (progressBarFill) {
                progressBarFill.classList.remove('w-2/3');
                progressBarFill.classList.add('w-full');
            }
            if (progressText) progressText.textContent = "90% Complete";
            if (stepTitle) stepTitle.textContent = "Step 3: Security Setup";
        });
    }

    if (btnBackStep3 && stepIdentity && stepSecurity) {
        btnBackStep3.addEventListener('click', () => {
            stepSecurity.classList.add('hidden');
            stepIdentity.classList.remove('hidden');

            if (step3Indicator) {
                step3Indicator.classList.remove('bg-primary', 'text-white');
                step3Indicator.classList.add('border-slate-200', 'text-slate-400', 'border-2');
                step3Indicator.classList.remove('text-white');
            }

            // Revert Progress Bar & Text
            if (progressBarFill) {
                progressBarFill.classList.remove('w-full');
                progressBarFill.classList.add('w-2/3');
            }
            if (progressText) progressText.textContent = "66% Complete";
            if (stepTitle) stepTitle.textContent = "Step 2: Identity Verification";
        });
    }

    if (btnFinishStep3 && successModal) {
        btnFinishStep3.addEventListener('click', () => {
            successModal.classList.remove('hidden');
        });
    }
});
