const sliders = document.querySelectorAll(".slider");

sliders.forEach(function (slider) {

    const leftArrow = slider.querySelector(".leftArrow");
    const rightArrow = slider.querySelector(".rightArrow");
    const movieContainer = slider.querySelector(".movieContainer");

    rightArrow.addEventListener("click", function () {

        movieContainer.scrollBy({
            left: 1000,
            behavior: "smooth"
        });

    });

    leftArrow.addEventListener("click", function () {

        movieContainer.scrollBy({
            left: -1000,
            behavior: "smooth"
        });

    });

});