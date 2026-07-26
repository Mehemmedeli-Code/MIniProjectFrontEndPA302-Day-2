const BASE_URL = "https://api.tvmaze.com/shows";

function getMovies(callback) {

    fetch(BASE_URL)
        .then(function (response) {

            return response.json();

        })
        .then(function (data) {

            callback(data);

        })
        .catch(function(error){

            loading.style.display="none";

            alert("Movies could not be loaded.");

            console.log(error);

});

}

