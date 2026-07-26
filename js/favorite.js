document.addEventListener("click", function (event) {

    if (event.target.classList.contains("favoriteBtn")) {

        const id = event.target.dataset.id;

        let favorites =
            JSON.parse(localStorage.getItem("favorites")) || [];

        if (!favorites.includes(id)) {

            favorites.push(id);

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            event.target.innerText = "❤ Added";

        }

        else {

            favorites = favorites.filter(function (item) {

                return item != id;

            });

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            event.target.innerText = "❤";

        }

    }

});

window.addEventListener("load", function(){

    let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

    document.querySelectorAll(".favoriteBtn")

    .forEach(function(button){

        if(favorites.includes(button.dataset.id)){

            button.innerText="❤ Added";

        }

    });

});