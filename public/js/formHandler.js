//stop double click raceCondition for newForm and editForm.

const form = document.getElementById("listingForm");
const submitBtn = document.getElementById("submitBtn");

if(form && submitBtn){
    form.addEventListener("submit", ()=>{
    if(!form.checkValidity()){
        return; //wait until bootstrap validation passes
    }
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<div class="spinner-border spinner-border-sm text-light" role="status">
                                <span class="visually-hidden">Loading...</span> </div>`
    });
};