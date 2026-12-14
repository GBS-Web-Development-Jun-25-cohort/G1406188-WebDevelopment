function updateFavouritesCount() {
    const countElement = document.getElementById("favourites-count");

    if (!countElement) return;

    const favourites = JSON.parse(localStorage.getItem("favourites")) || [];

    countElement.textContent = favourites.length;

    if (favourites.length > 0) {
        countElement.classList.remove("hide");
    } else {
        countElement.classList.add("hide");
    }
}

// Update when page loads
updateFavouritesCount();