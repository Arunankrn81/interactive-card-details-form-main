const cardForm = document.getElementById("cardForm");

const cardName = document.getElementById("cardName");
const cardNumber = document.getElementById("cardNumber");
const cardMonth = document.getElementById("cardMonth");
const cardYear = document.getElementById("cardYear");
const cardCvc = document.getElementById("cardCvc");

const displayCardName = document.getElementById("displayCardName");
const displayCardNumber = document.getElementById("displayCardNumber");
const displayMonth = document.getElementById("displayMonth");
const displayYear = document.getElementById("displayYear");
const displayCvc = document.getElementById("displayCvc");

const nameError = document.getElementById("nameError");
const numberError = document.getElementById("numberError");
const dateError = document.getElementById("dateError");
const cvcError = document.getElementById("cvcError");

const thankYou = document.getElementById("thankYou");
const continueBtn = document.getElementById("continueBtn");

function showError(input, errorElement, message) {
    input.classList.add("input-error");
    errorElement.textContent = message;
}

function clearError(input, errorElement) {
    input.classList.remove("input-error");
    errorElement.textContent = "";
}

cardName.addEventListener("input", () => {
    displayCardName.textContent =
        cardName.value.trim() || "JANE APPLESEED";

    clearError(cardName, nameError);
});

cardNumber.addEventListener("input", () => {
    let value = cardNumber.value.replace(/\D/g, "");
    value = value.substring(0, 16);

    let formattedValue = value.replace(/(.{4})/g, "$1 ").trim();

    cardNumber.value = formattedValue;
    displayCardNumber.textContent =
        formattedValue || "0000 0000 0000 0000";

    clearError(cardNumber, numberError);
});

cardMonth.addEventListener("input", () => {
    cardMonth.value = cardMonth.value.replace(/\D/g, "").substring(0, 2);
    displayMonth.textContent = cardMonth.value || "00";
    clearError(cardMonth, dateError);
});

cardYear.addEventListener("input", () => {
    cardYear.value = cardYear.value.replace(/\D/g, "").substring(0, 2);
    displayYear.textContent = cardYear.value || "00";
    clearError(cardYear, dateError);
});

cardCvc.addEventListener("input", () => {
    cardCvc.value = cardCvc.value.replace(/\D/g, "").substring(0, 3);
    displayCvc.textContent = cardCvc.value || "000";
    clearError(cardCvc, cvcError);
});

cardForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    if (cardName.value.trim() === "") {
        showError(cardName, nameError, "Can't be blank");
        isValid = false;
    } else {
        clearError(cardName, nameError);
    }

    const numberOnly = cardNumber.value.replace(/\s/g, "");

    if (numberOnly === "") {
        showError(cardNumber, numberError, "Can't be blank");
        isValid = false;
    } else if (numberOnly.length !== 16) {
        showError(cardNumber, numberError, "Wrong format, 16 numbers required");
        isValid = false;
    } else {
        clearError(cardNumber, numberError);
    }

    if (cardMonth.value.trim() === "" || cardYear.value.trim() === "") {
        showError(cardMonth, dateError, "Can't be blank");
        cardYear.classList.add("input-error");
        isValid = false;
    } else {
        clearError(cardMonth, dateError);
        cardYear.classList.remove("input-error");
    }

    if (cardCvc.value.trim() === "") {
        showError(cardCvc, cvcError, "Can't be blank");
        isValid = false;
    } else if (cardCvc.value.length !== 3) {
        showError(cardCvc, cvcError, "3 numbers required");
        isValid = false;
    } else {
        clearError(cardCvc, cvcError);
    }

    if (isValid) {
        cardForm.style.display = "none";
        thankYou.style.display = "block";
    }
});

continueBtn.addEventListener("click", () => {
    cardForm.reset();

    displayCardName.textContent = "JANE APPLESEED";
    displayCardNumber.textContent = "0000 0000 0000 0000";
    displayMonth.textContent = "00";
    displayYear.textContent = "00";
    displayCvc.textContent = "000";

    thankYou.style.display = "none";
    cardForm.style.display = "block";
});

/* MOBILE CARD SWAP EFFECT */

const cardsSection = document.querySelector(".cards-section");

cardsSection.addEventListener("click", function () {
    if (window.innerWidth <= 900) {
        cardsSection.classList.toggle("mobile-swap");
    }
});