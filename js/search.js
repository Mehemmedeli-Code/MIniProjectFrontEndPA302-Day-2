const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const text = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".movieCard");

    let found = false;

    cards.forEach(function(card){

        const movieName =
        card.querySelector("h3").innerText.toLowerCase();

        if(movieName.includes(text)){

            card.style.display="block";

            found = true;

        }

        else{

            card.style.display="none";

        }

    });

    let message = document.getElementById("noMovie");

    if(!found){

        if(!message){

            message=document.createElement("h2");

            message.id="noMovie";

            message.innerText="No movies found";

            message.style.textAlign="center";

            message.style.marginTop="40px";

            document.querySelector("main").append(message);

        }

    }

    else{

        if(message){

            message.remove();

        }

    }

});

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {

    searchInput.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    searchInput.focus();

});