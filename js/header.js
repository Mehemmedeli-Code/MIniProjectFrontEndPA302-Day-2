const header = document.querySelector("header");

window.addEventListener("scroll", function(){

    if(window.scrollY > 80){

        header.classList.add("headerActive");

    }

    else{

        header.classList.remove("headerActive");

    }

});