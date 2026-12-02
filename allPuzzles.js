/* =========================================================
   ALL PUZZLES PAGE
========================================================= */

const puzzlePicker = document.getElementById("puzzle-picker");

const backButton = document.getElementById("back-to-index");

const indexButtonBtm = document.getElementById("back-to-index-bottom");

const filterButtons = document.querySelectorAll(".filter-button");

const randomButton = document.getElementById("random-puzzle-button");

const PUZZLE_PROGRESS_KEY =
    "pokemonStrandsPuzzleProgressV1";


/* =========================================================
   GET SAVED PROGRESS
========================================================= */

function getAllPuzzleProgress() {

    try {

        return JSON.parse(
            localStorage.getItem(
                PUZZLE_PROGRESS_KEY
            )
        ) || {};

    } catch (error) {

        console.error(
            "Could not load puzzle progress:",
            error
        );

        return {};
    }
}


/* =========================================================
   DETERMINE PUZZLE STATUS
========================================================= */

function getPuzzleStatus(puzzle) {

    const allProgress =
        getAllPuzzleProgress();

    const progress =
        allProgress[puzzle.id];


    /*
        No saved data at all.
    */

    if (!progress) {

        return {
            text: "Not Started",
            className: "status-not-started"
        };

    }


    /*
        Completed puzzle.
    */

    if (progress.completed) {

        return {
            text: "Completed",
            className: "status-completed"
        };

    }


    /*
        Player has made some progress.
    */

    const foundCount =
        progress.foundWords?.length || 0;

    const bonusCount =
        progress.bonusWords?.length || 0;

    const hintProgress =
        progress.hintProgress || 0;


    if (
        foundCount > 0 ||
        bonusCount > 0 ||
        hintProgress > 0
    ) {

        return {
            text: "In Progress",
            className: "status-in-progress"
        };

    }


    /*
        Save exists, but nothing has
        actually been accomplished.
    */

    return {
        text: "Not Started",
        className: "status-not-started"
    };
}


/* =========================================================
   RENDER PUZZLES
========================================================= */

function renderAllPuzzles() {

    puzzlePicker.innerHTML = "";

const archivePuzzles = getArchivePuzzles();

archivePuzzles.forEach(
    (puzzle) => {


            const puzzleCard =
                document.createElement("article");


            puzzleCard.classList.add("puzzle-card");

            puzzleCard.dataset.difficulty = puzzle.difficulty;

            /* -------------------------
               Card Header
            ------------------------- */

            const cardHeader = document.createElement("div");


            cardHeader.classList.add("puzzle-card-header");


            const puzzleNumber = document.createElement("p");


            puzzleNumber.classList.add("puzzle-card-number");


            puzzleNumber.textContent = `${puzzle.releaseDate}`;

            /*
                Status badge.
            */

            const status = getPuzzleStatus(puzzle);

            const statusBadge = document.createElement("span");

            statusBadge.classList.add("puzzle-status", status.className);

            statusBadge.textContent = status.text;

            cardHeader.appendChild(puzzleNumber);

            cardHeader.appendChild(statusBadge);

            /* -------------------------
               Theme
            ------------------------- */

            const puzzleTheme =
                document.createElement("h2");


            puzzleTheme.classList.add(
                "puzzle-card-theme"
            );


            puzzleTheme.textContent =
                puzzle.theme;



            /* -------------------------
               Puzzle Info
            ------------------------- */

            const puzzleInfo =
                document.createElement("div");


            puzzleInfo.classList.add(
                "puzzle-card-info"
            );



            const puzzleDifficulty =
                document.createElement("p");


            puzzleDifficulty.classList.add(
                "puzzle-card-difficulty"
            );
            

            if (puzzle.difficulty) {
            const difficultyClass = `difficulty-${puzzle.difficulty.toLowerCase()}`;
            puzzleDifficulty.classList.add(difficultyClass);
            };    

            puzzleDifficulty.textContent =
                puzzle.difficulty
                    ? puzzle.difficulty
                    : "Unrated";



            const answerCount =
                document.createElement("p");


            answerCount.classList.add(
                "puzzle-card-answer-count"
            );


            answerCount.textContent =
                `${puzzle.words.length} Pokemon`;



            puzzleInfo.appendChild(
                puzzleDifficulty
            );


            puzzleInfo.appendChild(
                answerCount
            );



            /* -------------------------
               Progress Text
            ------------------------- */

            const progressText =
                document.createElement("p");


            progressText.classList.add(
                "puzzle-progress-text"
            );


            const allProgress =
                getAllPuzzleProgress();


            const savedProgress =
                allProgress[puzzle.id];


            const totalAnswers =
                puzzle.words.length + 1;


            const foundCount =
                savedProgress?.foundWords?.length || 0;


            if (
                savedProgress?.completed
            ) {

                progressText.textContent =
                    `${totalAnswers} / ${totalAnswers} found`;

            } else if (
                foundCount > 0
            ) {

                progressText.textContent =
                    `${foundCount} / ${totalAnswers} found`;

            } else {

                progressText.textContent =
                    "No progress yet";

            }



            /* -------------------------
               Play Button
            ------------------------- */

            const playButton =
                document.createElement("button");


            playButton.classList.add(
                "puzzle-select"
            );


            /*
                Change button wording depending
                on status.
            */

            if (
                status.text === "Completed"
            ) {

                playButton.textContent =
                    "Play Again";

            } else if (
                status.text === "In Progress"
            ) {

                playButton.textContent =
                    "Continue";

            } else {

                playButton.textContent =
                    "Play Puzzle";

            }



            playButton.addEventListener(
                "click",
                () => {

                window.location.href =
                    `puzzle.html?puzzle=${puzzle.id}`;

                }
            );



            /* -------------------------
               Assemble Card
            ------------------------- */

            puzzleCard.appendChild(
                cardHeader);


            puzzleCard.appendChild(
                puzzleTheme);


            puzzleCard.appendChild(
                puzzleInfo
            );


            puzzleCard.appendChild(
                progressText
            );


            puzzleCard.appendChild(
                playButton
            );


            puzzlePicker.appendChild(
                puzzleCard
            );

        }
    );
}

/* =========================================================
   PUZZLE FILTERS
========================================================= */
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from every button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Make clicked button active
        button.classList.add("active");

        const difficulty = button.dataset.difficulty;

        filterPuzzles(difficulty);
    });

});

function filterPuzzles(difficulty) {

    const puzzleCards = document.querySelectorAll(".puzzle-card");

    puzzleCards.forEach(card => {

        const cardDifficulty = card.dataset.difficulty;

        if (
            difficulty === "All" ||
            cardDifficulty === difficulty
        ) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });
}

function randomPuzzles() {

    const availablePuzzles = getArchivePuzzles();

    if (availablePuzzles.length === 0) {
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * availablePuzzles.length
    );

    const selectedPuzzle = availablePuzzles[randomIndex];

    window.location.href =
        `puzzle.html?puzzle=${selectedPuzzle.id}`;
}

document.getElementById("random-puzzle-button")
    ?.addEventListener("click", randomPuzzles);


/* =========================================================
   BACK BUTTON
========================================================= */

backButton.addEventListener(
    "click",
    () => {

        window.location.href =
            "index.html";

    }
);

indexButtonBtm.addEventListener(
    "click",
    () => {

        window.location.href =
            "index.html";

    }
);


/* =========================================================
   START
========================================================= */

renderAllPuzzles();