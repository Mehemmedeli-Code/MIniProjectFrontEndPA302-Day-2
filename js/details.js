const moviePoster = document.getElementById("moviePoster");
const movieTitle = document.getElementById("movieTitle");
const movieRating = document.getElementById("movieRating");
const movieLanguage = document.getElementById("movieLanguage");
const movieGenres = document.getElementById("movieGenres");
const moviePremiered = document.getElementById("moviePremiered");
const movieRuntime = document.getElementById("movieRuntime");
const movieSummary = document.getElementById("movieSummary");

const watchBtn = document.getElementById("watchBtn");
const favoriteBtn = document.getElementById("favoriteBtn");

const recommendContainer = document.querySelector(".recommendContainer");
const castContainer = document.querySelector(".castContainer");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

function removeTags(text) {
    if (!text) return "";
    return text.replace(/<[^>]*>/g, "");
}

// ======================
// MAIN MOVIE
// ======================

fetch(BASE_URL + "/" + movieId)
    .then(function (response) {
        return response.json();
    })
    .then(function (movie) {

        // Poster
        moviePoster.src = movie.image
            ? movie.image.original
            : "./assets/images/no-image.png";

        // Title
        movieTitle.innerText = movie.name;

        // Rating
        movieRating.innerText = movie.rating && movie.rating.average != null
            ? "⭐ " + movie.rating.average
            : "⭐ N/A";

        // Language
        movieLanguage.innerText = "🌐 " + movie.language;

        // Genres
        movieGenres.innerText = "🎭 " + movie.genres.join(", ");

        // Premiered
        moviePremiered.innerText = "📅 " + movie.premiered;

        // Runtime
        movieRuntime.innerText = movie.runtime
            ? "⏱ " + movie.runtime + " min"
            : "⏱ N/A";

        // Summary
        movieSummary.innerText = movie.summary
            ? removeTags(movie.summary)
            : "No description available.";

        // Watch Button
        watchBtn.onclick = function () {
            if (movie.officialSite) {
                window.open(movie.officialSite, "_blank");
            } else {
                alert("Official site is not available.");
            }
        };

        // Favorite Button Initial State
        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        if (favorites.includes(String(movieId))) {
            favoriteBtn.innerHTML = "❤️ Added";
        } else {
            favoriteBtn.innerHTML = "🤍 Favorite";
        }

        // Favorite Button Click
        favoriteBtn.onclick = function () {

            let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

            if (favorites.includes(String(movieId))) {

                favorites = favorites.filter(function (item) {
                    return item != movieId;
                });

                favoriteBtn.innerHTML = "🤍 Favorite";

            } else {

                favorites.push(String(movieId));

                favoriteBtn.innerHTML = "❤️ Added";

            }

            localStorage.setItem("favorites", JSON.stringify(favorites));
        };

        // ======================
        // YOU MAY ALSO LIKE
        // ======================

        getMovies(function (movies) {

            let recommendMovies = movies.filter(function (item) {
                return item.id != movie.id;
            });

            recommendMovies.sort(function () {
                return Math.random() - 0.5;
            });

            recommendMovies = recommendMovies.slice(0, 8);

            let cards = "";

            recommendMovies.forEach(function (item) {

                let image = "./assets/images/no-image.png";

                if (item.image) {
                    image = item.image.medium;
                }

                cards += `
                <div class="movieCard" onclick="location.href='details.html?id=${item.id}'">

                    <img src="${image}" alt="${item.name}">

                    <h3>${item.name}</h3>

                    <button onclick="event.stopPropagation();location.href='details.html?id=${item.id}'">
                        Show Details
                    </button>

                </div>
                `;
            });

            recommendContainer.innerHTML = cards;

        });

    });

// ======================
// CAST
// ======================

fetch(BASE_URL + "/" + movieId + "/cast")
    .then(function (response) {
        return response.json();
    })
    .then(function (cast) {

        let actors = "";

        if (cast.length === 0) {

            actors = "<h3>No Cast Information</h3>";

        } else {

            cast.slice(0, 8).forEach(function (person) {

                let image = "./assets/images/no-person.png";

                if (person.person.image) {
                    image = person.person.image.medium;
                }

                actors += `
                <div class="actorCard">

                    <img src="${image}" alt="${person.person.name}">

                    <h4>${person.person.name}</h4>

                </div>
                `;

            });

        }

        castContainer.innerHTML = actors;

    });