const searchBox = document.getElementById("search-box");
const searchBtn = document.getElementById("btn");
const movieCard = document.getElementById("movie-card");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("error-msg");

const apiKey = "7a7023f5bba55e663b87e045e7e192fa";
const imgBaseUrl = "https://image.tmdb.org/t/p/w500";

async function performSearch() {
    const movieName = searchBox.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }

    movieCard.innerHTML = "";
    errorMsg.innerHTML = "";
    loading.style.display = "block";

    try {
        const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(movieName)}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            displayMovie(data.results[0]);
        } else {
            errorMsg.innerHTML = `<p style="color: #ff0000; font-weight: bold;">Movie not found! Try another name.</p>`;
        }
    } catch (error) {
        errorMsg.innerHTML = `<p style="color: #ff0000;">Error: Unable to connect to server.</p>`;
    } finally {
        loading.style.display = "none";
    }
}

searchBtn.addEventListener("click", performSearch);

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        performSearch();
    }
});


function displayMovie(movie) {
    const poster = movie.poster_path 
        ? `${imgBaseUrl}${movie.poster_path}` 
        : "https://via.placeholder.com/500x750?text=No+Poster";

    movieCard.innerHTML = `
        <div class="card-inner" style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 15px; text-align: center;">
            <img src="${poster}" alt="${movie.title}" style="width: 200px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.5);">
            <h2 style="margin-top: 15px; color: #ff0000;">${movie.title}</h2>
            <p><strong>Release Date:</strong> ${movie.release_date || "N/A"}</p>
            <p><strong>Rating:</strong> ⭐ ${movie.vote_average || "N/A"}</p>
            <p style="font-size: 0.9rem; color: #ccc;">${movie.overview ? movie.overview.substring(0, 150) + "..." : "No description available."}</p>
        </div>
    `;
}