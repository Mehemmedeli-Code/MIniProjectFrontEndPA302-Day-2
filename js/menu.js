const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

menuBtn.addEventListener("click", function () {

    mobileMenu.classList.add("active");

});

closeMenu.addEventListener("click", function () {

    mobileMenu.classList.remove("active");

});

window.addEventListener("click", function (event) {

    if (

        !mobileMenu.contains(event.target) &&

        !menuBtn.contains(event.target)

    ) {

        mobileMenu.classList.remove("active");

    }

});