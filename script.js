let selectedRating = null;

const buttons = document.querySelectorAll(".rate-btn");
const submitBtn = document.getElementById("submit-btn");
const result = document.getElementById("result");
const ratingCard = document.getElementById("rating-card");
const thankYouCard = document.getElementById("thank-you-card");

/* Rating selection */
buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    selectedRating = btn.textContent;
  });
});

/* Submit action */
submitBtn.addEventListener("click", () => {

  if (!selectedRating) {
    alert("Please select a rating first!");
    return;
  }

  result.textContent = `You selected ${selectedRating} out of 5`;

  ratingCard.classList.add("hidden");
  thankYouCard.classList.remove("hidden");
});