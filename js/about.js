const bgImageEl = document.querySelector(".about_intro");

window.addEventListener("scroll", () => {
    updateImage();
});


function updateImage() {                // scrollY
    bgImageEl.style.opacity = 1 - window.pageYOffset / 900;

    bgImageEl.style.backgroundSize =
        160 - window.pageYOffset / 13 + "%";
}