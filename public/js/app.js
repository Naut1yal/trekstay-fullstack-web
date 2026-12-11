const delBtn = document.querySelector("#delBtn");
const delForm = document.querySelector("#delForm");

if(delBtn){
    delBtn.addEventListener("click",()=>{
        const confirmed = confirm("Are you sure you want to delete this listing?");
        if(confirmed){
            delForm.submit();
        }
    });
}



(() => {
    'use strict';

    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                const submitBtn = form.querySelector('button[type="submit"], button:not([type])');
                if (submitBtn) submitBtn.disabled = true;
            }

            form.classList.add('was-validated');
        });
    });
})();

//for flash message:

document.addEventListener("DOMContentLoaded", function () {

    const flashMessage = document.querySelector('.flash-message');

    if (flashMessage) {
      // Wait for 2000 milliseconds (2 seconds)
      setTimeout(function () {
        // a smooth fade-out effect
        flashMessage.style.transition = "opacity 0.5s ease";
        flashMessage.style.opacity = "0";

        // Completely remove it from the layout after the fade finishes
        setTimeout(() => flashMessage.remove(), 500);
      }, 1500); 
    }
  });

// for Toggle Switch Dark/Light
  document.addEventListener("DOMContentLoaded", () => {
    const themeSwitch = document.getElementById("switchCheckReverse");
    const htmlElement = document.documentElement;

    if (!themeSwitch) return;

    // Keep switch ON if dark mode was previously selected
    if (localStorage.getItem("theme") === "dark") {
        themeSwitch.checked = true;
    }

    // Toggle theme and save preference on click
    themeSwitch.addEventListener("change", () => {
        if (themeSwitch.checked) {
            htmlElement.setAttribute("data-bs-theme", "dark");
            localStorage.setItem("theme", "dark");
        } else {
            htmlElement.setAttribute("data-bs-theme", "light");
            localStorage.setItem("theme", "light");
        }
    });
});


