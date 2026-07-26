const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Welcome to WatchingYou!");

    window.location.href = "index.html";

});