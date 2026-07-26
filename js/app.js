const hero = document.getElementById("hero");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");

const trendingContainer = document.querySelector(".trending");
const popularContainer = document.querySelector(".popular");
const comedyContainer = document.querySelector(".comedy");
const dramaContainer = document.querySelector(".drama");

const loading = document.getElementById("loading");

const watchBtn = document.querySelector(".watchBtn");
const infoBtn = document.querySelector(".infoBtn");

let heroMovie = null;
let heroIndex = 0;
let allMovies = [];

function removeTags(text){

    if(text==null){
        return "";
    }

    return text.replace(/<[^>]*>/g,"");

}

function createHero(movie){

    heroMovie = movie;

    if(movie.image){
        hero.style.backgroundImage = `url(${movie.image.original})`;
    }

    heroTitle.innerText = movie.name;

    heroDescription.innerText = removeTags(movie.summary);

}

function createMovieCard(movie){

    let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

    let added = favorites.includes(String(movie.id));

    let imageUrl = "";

    if(movie.image){
        imageUrl = movie.image.medium;
    }

    let rating = "N/A";

    if(movie.rating && movie.rating.average != null){
        rating = movie.rating.average;
    }

    return `

    <div class="movieCard" onclick="location.href='details.html?id=${movie.id}'" data-id="${movie.id}">

        <img src="${imageUrl}" alt="${movie.name}">

        <div class="movieInfo">

            <h3>${movie.name}</h3>

            <p class="movieRating">

                ⭐ ${rating}

            </p>

            <button
                class="favoriteBtn"
                data-id="${movie.id}">

                ❤

            </button>

            <button
                class="detailsBtn"
                onclick="event.stopPropagation();
                location.href='details.html?id=${movie.id};
                toggleFavorite(${movie.id},this)'">

                ${added ? "❤️ Added" : "🤍 Favorite"}

                Show Details

            </button>

        </div>

    </div>

`;

}

function renderMovies(container,movies){

    let cards="";

    movies.forEach(function(movie){

        cards+=createMovieCard(movie);

    });

    container.innerHTML=cards;

}

watchBtn.addEventListener("click",function(){

    if(heroMovie!=null){

        location.href="details.html?id="+heroMovie.id;

    }

});

infoBtn.addEventListener("click",function(){

    if(heroMovie!=null){

        location.href="details.html?id="+heroMovie.id;

    }

});

function autoHero(){

    setInterval(function(){

        heroIndex++;

        if(heroIndex>=allMovies.length){

            heroIndex=0;

        }

        createHero(allMovies[heroIndex]);

    },5000);

}

getMovies(function(movies){

    allMovies=movies;

    createHero(allMovies[0]);

    renderMovies(
        trendingContainer,
        movies.slice(0,20)
    );

    renderMovies(
        popularContainer,
        movies.filter(function(movie){

            return movie.rating.average>=8;

        })
    );

    renderMovies(
        comedyContainer,
        movies.filter(function(movie){

            return movie.genres.includes("Comedy");

        })
    );

    renderMovies(
        dramaContainer,
        movies.filter(function(movie){

            return movie.genres.includes("Drama");

        })
    );

    autoHero();

    loading.style.display="none";

});


function toggleFavorite(id,button){

    let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

    id = String(id);

    if(favorites.includes(id)){

        favorites = favorites.filter(function(item){

            return item != id;

        });

        button.innerHTML="🤍 Favorite";

    }

    else{

        favorites.push(id);

        button.innerHTML="❤️ Added";

    }

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

}