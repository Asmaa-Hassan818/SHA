const ratingInputs = document.querySelectorAll('input[name="rating"]');
const ratingText = document.getElementById("rating-text");
const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");

const ratingword = {
    1: "Terrible", 
    2: "Bad", 
    3: "Okay", 
    4: "Good",
    5: "Excellent"
};

window.addEventListener("DOMContentLoaded", loadReviews);

ratingInputs.forEach(input => {
    input.addEventListener("change", () => {
        const value = input.value;
        ratingText.textContent = ratingword[value];
    });
});

reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const rating = document.querySelector('input[name="rating"]:checked');
    const reviewerName = document.getElementById("reviewer-name").value.trim();
    const courseName = document.getElementById("course-name").value.trim();
    const reviewText = document.getElementById("review-text").value.trim();

    if (!rating || !reviewerName || !courseName || !reviewText) {
        alert("Please fill out all fields and select a rating.");
        return;
    }

    const reviewData = {
        reviewerName,
        courseName,
        reviewText,
        rating: rating.value
    };

    addReviewToDOM(reviewData);
    saveReview(reviewData);

    reviewForm.reset();
    ratingText.textContent = "Select a rating";
    ratingInputs.forEach(input => input.checked = false);
});

function addReviewToDOM(reviewData) {
    const reviewItem = document.createElement("div");
    reviewItem.classList.add("review-item");
    reviewItem.innerHTML = `
        <p><strong>${reviewData.reviewerName}</strong> reviewed <em>${reviewData.courseName}</em></p>
        <p>Rating: ${ratingword[reviewData.rating]}</p>
        <p class="review-text">${reviewData.reviewText}</p>
        <button class="edit-btn">✏ Edit</button>
        <button class="delete-btn">🗑 Delete</button>
        <hr>
    `;

    reviewItem.querySelector(".delete-btn").addEventListener("click", () => {
        reviewItem.remove();
        deleteReview(reviewData);
    });

  
    reviewItem.querySelector(".edit-btn").addEventListener("click", () => {
        document.getElementById("reviewer-name").value = reviewData.reviewerName;
        document.getElementById("course-name").value = reviewData.courseName;
        document.getElementById("review-text").value = reviewData.reviewText;
        document.querySelector(input[name="rating"][value="${reviewData.rating}"]).checked = true;
        ratingText.textContent = ratingword[reviewData.rating];

        reviewItem.remove();
        deleteReview(reviewData);
    });

    reviewsList.appendChild(reviewItem);
}

function saveReview(reviewData) {
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push(reviewData);
    localStorage.setItem("reviews", JSON.stringify(reviews));
}
function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.forEach(review => addReviewToDOM(review));
}

function deleteReview(reviewData) {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews = reviews.filter(r => !(r.reviewerName === reviewData.reviewerName &&
                                    r.courseName === reviewData.courseName &&
                                    r.reviewText === reviewData.reviewText &&
                                    r.rating === reviewData.rating));
    localStorage.setItem("reviews", JSON.stringify(reviews));
}