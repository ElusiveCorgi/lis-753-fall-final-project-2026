const form = document.querySelector("#review-form");
const confirmation = document.querySelector("#confirmation-message");

console.log(confirmation);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#reviewer-name").value;
    const book = document.querySelector("#book-title").value;
    const message = "Thank you, " + name + ", for submitting a review for " + book + "!";

    console.log(message);

    confirmation.textContent = message;

    confirmation.hidden = false;

});