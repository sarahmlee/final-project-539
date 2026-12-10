const buttons = document.querySelectorAll(".filter-buttons button");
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
})