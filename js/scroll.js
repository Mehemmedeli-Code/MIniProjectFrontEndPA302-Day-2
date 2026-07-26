const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

    if (scrollTop > 500) {

        backToTop.classList.add("show");

    }

    else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});