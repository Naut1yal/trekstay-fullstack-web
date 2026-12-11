// Stop double click raceCondition for newForm and editForm.
const form = document.getElementById("listingForm");

if (form) {
    const submitBtn = document.getElementById("submitBtn") || form.querySelector('button[type="submit"], button:not([type])');

    if (submitBtn) {
        form.addEventListener("submit", () => {
            if (!form.checkValidity()) {
                return; // wait until bootstrap validation passes
            }
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm text-light" role="status" aria-hidden="true"></span> Loading...`;
        });
    }
}
