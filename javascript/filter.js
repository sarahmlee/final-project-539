/* const buttons = document.querySelectorAll(".filter-buttons button");
const movies = document.querySelectorAll(".movie-card");

movies.forEach(movie => {
    movie.hidden = true;
})

buttons.forEach(button => {
    button.addEventListener("click", function() {

        const selectedGenre = button.textContent;

        movies.forEach(movie => {
            const genres = movie.querySelectorAll(".genres li");
            let match = false;

            genres.forEach(genre => {
                if (genre.textContent === selectedGenre) {
                    match = true;
                }
        });

            if (match || selectedGenre === "All Movies") {
                movie.hidden = false;
            } else {
                movie.hidden = true;
            }
        })
    })
})  */


const buttons = document.querySelectorAll(".filter-buttons button");
const movies = document.querySelectorAll(".movie-card");

function hasGenre(movie, genre) {
    const genreItems = movie.querySelectorAll(".genres li");
    for (const item of genreItems) {
        if (item.textContent === genre) {
            return true;
        }
    }
    return false;
}

for (const movie of movies) {
    movie.hidden = true;
}

for (const button of buttons) {
    button.addEventListener("click", function() {
        const selectedGenre = button.textContent;

        for (const nonButton of buttons) {
            nonButton.classList.remove("active");
        }
        button.classList.add("active");

        for (const movie of movies) {
            if (selectedGenre === "All Movies" || hasGenre(movie, selectedGenre)) {
                movie.hidden = false;
            } else {
                movie.hidden = true;
            }
        }
    });
}