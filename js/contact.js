// Counting input and remaining characters in textarea
const textareaEl = document.getElementById("textarea");
const totalCounterEl = document.getElementById("total-counter");
const remainingCounterEl = document.getElementById("remaining-counter");




textareaEl.addEventListener("input", () => {
    updateCounter();
});


updateCounter();        // show 0 0 before start writing



function updateCounter() {
    totalCounterEl.innerText = textareaEl.value.length;
    remainingCounterEl.innerText = textareaEl.maxLength - textareaEl.value.length;
}







// check inputs to enable Submit button 
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const submitButton = document.getElementById("submit");

function checkInputs() {
    if(nameInput.value.trim() !== "" && emailInput.value.trim() !== "" && textareaEl.value.trim() !== "")
        {   submitButton.disabled = false;
        } else {
            submitButton.disabled = true;
        }
}

nameInput.addEventListener("input", checkInputs);
emailInput.addEventListener("input", checkInputs);
textareaEl.addEventListener("input", checkInputs);






// check validity for email and submit message
const successMessage = document.getElementById("success_message");


submitButton.addEventListener("click", () => {
    if (!emailInput.checkValidity()) {
        alert("Please enter a valid email address!");
        emailInput.focus();
        return;
    }
    

    
    emailInput.value = ""
    textareaEl.value = ""
    submitButton.disabled = true;
    totalCounterEl.textContent = 0;
    remainingCounterEl.textContent = 200;

    successMessage.innerHTML = `
        <span>✓</span>
        <p>Thank you ${nameInput.value} for your message!</p>
        <small>Your enquiry has been submitted successfully.</small>`;


    nameInput.value = ""

    successMessage.classList.add("show");

    
    setTimeout(() => {successMessage.classList.remove("show");
                        }, 4000);
});



// Delete button
const deleteBtn = document.getElementById("delete_button")

deleteBtn.addEventListener("click", () => {
    textareaEl.value = ""
    submitButton.disabled = true;
    totalCounterEl.textContent = 0;
    remainingCounterEl.textContent = 200;
});




// Reset button
const resetBtn = document.getElementById("reset_button")

resetBtn.addEventListener("click", () => {
    submitButton.disabled = true;
    totalCounterEl.textContent = 0;
    remainingCounterEl.textContent = 200;
})







// FEEDBACK
const ratingEls = document.querySelectorAll(".rating");
const btnEl = document.getElementById("btn_feedback");
const containerEl = document.getElementById("feedback");

let selectedRating = "";


ratingEls.forEach((ratingEl)=>{
    ratingEl.addEventListener("click", () => {
        removeActive()
        selectedRating = ratingEl.innerText;
        ratingEl.classList.add("active")
    });
});


function removeActive(){    
    ratingEls.forEach((ratingEl) => {
        ratingEl.classList.remove("active");
    })
};


btnEl.addEventListener("click", () => {
    if(selectedRating !== ""){
        containerEl.innerHTML = `<strong>Thank You!</strong><br><br>
        <strong>Feedback: ${selectedRating}</strong>
        <p>We'll use your feedback to improve our customer support.</p>`
    }
});







// Countdown to new year
const dayEl = document.getElementById("day");
const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");


const newYearTime = new Date("Jan 1, 2027 00:00:00").getTime()

updateCountdown();

function updateCountdown(){
    const now = new Date().getTime();
    const gap = newYearTime - now;
   
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap / day);
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute);
    const s = Math.floor((gap % minute) / second);
    
    dayEl.innerText = d;
    hourEl.innerText = h;
    minuteEl.innerText = m;
    secondEl.innerText = s;

    setTimeout(updateCountdown, 1000);
}