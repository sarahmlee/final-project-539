const movies = [

    {
        "id": "movie-1",
        "title": "I Love Boosters",
        "interest": "aesthetics",
        "mood": "laugh",
        "english": true,
        "reason": "A crew turns shoplifitng into a statement about fashion."
    },

    {
        "id": "movie-2",
        "title": "Drive My Car",
        "interest": "characters",
        "mood": "heartbreak",
        "english": false,
        "reason": "A stage director and his driver slowly open up to each other."
    },

    {
        "id": "movie-3",
        "title": "Columbus",
        "interest": "aesthetics",
        "mood": "heartbreak",
        "english": true,
        "reason": "A friendship blossoms in Columbus, Indiana among Modernist architecture."
    },

    {
        "id": "movie-4",
        "title": "Our Little Sister",
        "interest": "characters",
        "mood": "heartbreak",
        "english": false,
        "reason": "Three sisters welcome a younger sister after their father dies."
    },

    {
        "id": "movie-5",
        "title": "Julian",
        "interest": "characters",
        "mood": "heartbreak",
        "english": false,
        "reason": "A couple dreams of celebrating their marriage across borders."
    },

    {
        "id": "movie-6",
        "title": "You Can See Everything",
        "interest": "plot",
        "mood": "laugh",
        "english": true,
        "reason": "Nathan Fielder and a film crew follow Elizabeth Holmes in the weeks before she goes to prison."
    },

    {
        "id": "movie-7",
        "title": "The Dream Songs",
        "interest": "aesthetics",
        "mood": "heartbreak",
        "english": false,
        "reason": "A strange dream pushes a student to confess her feelings."
    },

    {
        "id": "movie-8",
        "title": "In The Mood For Love",
        "interest": "aesthetics",
        "mood": "escape",
        "english": false,
        "reason": "Two neighbors become close while trying to respect a boundary."
    },

    {
        "id": "movie-9",
        "title": "Everything Everywhere All At Once",
        "interest": "plot",
        "mood": "escape",
        "english": true,
        "reason": "A family's tax troubles result in alternate universes and martial arts."
    },

    {
        "id": "movie-10",
        "title": "Arrival",
        "interest": "plot",
        "mood": "escape",
        "english": true,
        "reason": "A linguist is employed to find out the purpose of recent alien visitors."
    },

    {
        "id": "movie-11",
        "title": "Children of Men",
        "interest": "plot",
        "mood": "plot",
        "english": true,
        "reason": "A dangerous journey in a dystopian future to bring the only baby in the world to safety."
    },

    {
        "id": "movie-12",
        "title": "Swing Girls",
        "interest": "characters",
        "mood": "laugh",
        "english": false,
        "reason": "A group of highschool girls stumbles into forming a jazz band."
    },

    {
        "id": "movie-13",
        "title": "Dog Day Afternoon",
        "interest": "characters",
        "mood": "escape",
        "english": true,
        "reason": "A bank robbery gone wrong."
    },

    {
        "id": "movie-14",
        "title": "The Host",
        "interest": "plot",
        "mood": "escape",
        "english": false,
        "reason": "A river monster unleashes chaos in Seoul, South Korea."
    },

    {
        "id": "movie-15",
        "title": "Sinners",
        "interest": "plot",
        "mood": "escape",
        "english": true,
        "reason": "Twin brothers return home for a night of music and the supernatural."
    }

];

function recommendMovie(answers) {
    let bestMovie;
    let highestScore = -1;

    for (const movie of movies) {
        if (answers.language === "english" && !movie.english) {
            continue;
        }

        let score = 0;
        if (movie.mood === answers.mood) score += 3;
        if (movie.interest === answers.interest) score += 2;
        if (answers.language === "yes" && !movie.english) score += 1;

        if (score > highestScore) {
            highestScore = score;
            bestMovie = movie;
        }
    }
    return bestMovie;
}

const form = document.querySelector("#recommendation-quiz");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const interest = document.querySelector('input[name="interest"]:checked').value;
    const mood = document.querySelector('input[name="mood"]:checked').value;
    const language = document.querySelector('input[name="language"]:checked').value;

    const answers = {
        interest: interest,
        mood: mood,
        language: language
    };

    const movie = recommendMovie(answers);

    const tickets = document.querySelectorAll("#result .movie-card");
        tickets.forEach(ticket => {
            if (ticket.id === movie.id) {
                ticket.hidden = false;
            } else {
                ticket.hidden = true;
            }
            ticket.classList.remove("flipped");
        })
})