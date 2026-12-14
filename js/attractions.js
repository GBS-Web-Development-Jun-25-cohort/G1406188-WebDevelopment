// ======================================
// FAVOURITES - LOCAL STORAGE
// ======================================


const attractionsContainer = document.querySelector(".attractions-container");
const favouritesPage = document.getElementById("favourites-page");
const noFavourites = document.getElementById("no-favourites");


                    //parse - transform json 
// let favourites = JSON.parse(localStorage.getItem("favourites")) || [];  //loading favourites from local storage, if not exists will be empty [] 
let favourites;

const data = localStorage.getItem("favourites");
if (data) {
    favourites = JSON.parse(data);
} else {
    favourites = [];
}


function saveFavourites() {
    localStorage.setItem("favourites", JSON.stringify(favourites));     // save favourites, work even after refresh or close the browser

    updateFavouritesCount();
}




// ======================================
// DISPLAY FAVOURITES
// ======================================

function displayFavourites() {
    if (!favouritesPage) return;            // this 2 lines are only
    attractionsContainer.innerHTML = "";    // to prevent the bugs

    if (favourites.length === 0) {         
        noFavourites.hidden = false;        // show the text from h3 noFavourites id
        return;
    }

    noFavourites.hidden = true;

    favourites.forEach(favourite => {
        attractionsContainer.insertAdjacentHTML("beforeend", favourite.html);
    });
}


// ======================================
// UPDATE HEART BUTTONS
// ======================================

function updateFavouriteButtons() {
    const cards = document.querySelectorAll(".attraction-card");
    cards.forEach(card => {

        const button = card.querySelector(".favourite-btn");
        const name = card.dataset.name;

        // if (!button) return;

        const isFavourite = favourites.some(item => item.name === name);

        button.classList.toggle("active", isFavourite);

        button.dataset.tooltip = isFavourite ? "Remove from favourites" : "Add to favourites";
    });
}


// ======================================
// ADD / REMOVE FAVOURITES
// ======================================

attractionsContainer.addEventListener("click", event => {
    const button = event.target.closest(".favourite-btn");

    if (!button) return;

    const card = button.closest(".attraction-card");
    const name = card.dataset.name;

    const existingIndex = favourites.findIndex(
        item => item.name === name
    );

    if (existingIndex === -1) {

        // ADD TO FAVOURITES

        button.classList.add("active");
        button.dataset.tooltip = "Remove from favourites";

        favourites.push({
            name: name,
            html: card.outerHTML
        });

    } else {

        // REMOVE FROM FAVOURITES

        favourites.splice(existingIndex, 1);

        if (favouritesPage) {
            card.remove();
        }
    }

    saveFavourites();

    if (favouritesPage && favourites.length === 0) {
        noFavourites.hidden = false;
    }
    updateFavouriteButtons();
});


// ======================================
// INITIALISE PAGE
// ======================================

// If we are on the Favourites page
if (favouritesPage) {
    displayFavourites();
}

// Update hearts on Attractions page
updateFavouriteButtons();



// ======================================
// SEARCH AND FILTER ATTRACTIONS
// ======================================

const searchForm = document.querySelector("#attractions form");
const searchInput = document.getElementById("atractions-search-input");
const searchMenu = document.querySelector(".search-menu");
const menuText = document.querySelector(".search-menu p");
const searchLists = document.querySelector(".search-lists");
const categoryItems = document.querySelectorAll(".search-lists li");
const noResults = document.getElementById("no-results");

// Selected category
let selectedCategory = "";


// ======================================
// FILTER FUNCTION
// ======================================

function filterAttractions() {

    const searchValue = searchInput.value.trim().toLowerCase();

    const attractionCards = document.querySelectorAll(".attraction-card");

    let foundAttractions = 0;

    attractionCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();
        const category = card.dataset.category.toLowerCase();

        const description = card.querySelector(".attraction-description")
                                .textContent.toLowerCase();

        // Check search input
        const matchesSearch =
            name.includes(searchValue) ||
            category.includes(searchValue) ||
            description.includes(searchValue);

        // Check selected category
        const matchesCategory =
            selectedCategory === "" ||
            category === selectedCategory;

        // Show card only if both conditions match
        if (matchesSearch && matchesCategory) {

            card.style.display = "";
            foundAttractions++;

        } else {

            card.style.display = "none";

        }

    });

    // No results message
    noResults.hidden = foundAttractions > 0;
}


// ======================================
// SEARCH INPUT - INPUT EVENT
// ======================================

if (searchInput) {

    searchInput.addEventListener("input", filterAttractions);

}


// ======================================
// PREVENT FORM SUBMISSION
// ======================================

if (searchForm) {

    searchForm.addEventListener("submit", event => {

        event.preventDefault();
        filterAttractions();

    });

}


// ======================================
// OPEN / CLOSE CATEGORY MENU
// ======================================

if (searchMenu && searchLists) {

    searchMenu.addEventListener("click", () => {

        searchLists.classList.toggle("hide");
        searchMenu.classList.toggle("rotate");

    });

}


// ======================================
// SELECT CATEGORY
// ======================================

categoryItems.forEach(item => {

    item.addEventListener("click", () => {

        const categoryName = item.querySelector("p").textContent.trim();

        // No category = show all categories
        if (categoryName.toLowerCase() === "no category") {

            selectedCategory = "";

        } else {

            selectedCategory = categoryName.toLowerCase();

        }

        // Update selected text
        menuText.textContent = categoryName;

        // Close category menu
        searchLists.classList.add("hide");
        searchMenu.classList.remove("rotate");

        // Filter attractions
        filterAttractions();

    });

});




// ======================================
// LIGHTBOX
// ======================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

const closeLightbox = document.getElementById("close-lightbox");
const prevImage = document.getElementById("prev-image");
const nextImage = document.getElementById("next-image");

let currentImageIndex = 0;
let currentGalleryCard = null;

// GET IMAGES FROM THE CURRENT PAGE

function getAttractionImages(card) {
    return Array.from(
        card.querySelectorAll(".attraction-image")
    );
}


// DISPLAY IMAGE

function showImage() {

    const images = getAttractionImages(currentGalleryCard);

    if (images.length === 0) return;

    lightboxImage.src = images[currentImageIndex].src;
    lightboxImage.alt = images[currentImageIndex].alt;
}


// OPEN LIGHTBOX

attractionsContainer.addEventListener("click", event => {

    if (!event.target.classList.contains("attraction-image")) return;

    // Get the card that was clicked
    currentGalleryCard = event.target.closest(".attraction-card");

    // Get images only from this card
    const images = getAttractionImages(currentGalleryCard);

    currentImageIndex = images.indexOf(event.target);

    showImage();
    lightbox.classList.add("active");
});


// NEXT IMAGE

nextImage.addEventListener("click", () => {

    const images = getAttractionImages(currentGalleryCard);

    if (images.length === 0) return;

    currentImageIndex = (currentImageIndex + 1) % images.length;

    showImage();
});


// PREVIOUS IMAGE

prevImage.addEventListener("click", () => {

    const images = getAttractionImages(currentGalleryCard);

    if (images.length === 0) return;

    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    }

    showImage();
});


// CLOSE LIGHTBOX

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});



const menuEl = document.querySelector(".search-menu");
const menuTextEl = document.querySelector(".search-menu p");
const socialListsEl = document.querySelector(".search-lists");
const liEls = document.querySelectorAll(".search-lists li");


// menuEl.addEventListener("click", ()=> {
//     socialListsEl.classList.toggle("hide");
//     menuEl.classList.toggle("rotate");
// })

// liEls.forEach(liEl => {
//     liEl.addEventListener("click", ()=> {
//         menuTextEl.innerHTML = liEl.innerHTML;
//         socialListsEl.classList.add("hide");
//         menuEl.classList.toggle("rotate");
//     })
// })