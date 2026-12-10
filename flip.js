const flipButtons = document.querySelectorAll(".button-flip");

for (const button of flipButtons) {
    button.addEventListener("click", function() {
        const card = button.closest(".movie-card");
        card.classList.toggle("flipped")
    })
}