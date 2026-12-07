/* =========================================================
   POKEMON STRANDS
   ========================================================= */
// Determine which page is being played
const gameMode =
    document.body.dataset.gameMode || "daily";

// Current puzzle state
let currentPuzzleIndex = 0;
let puzzle = puzzles[currentPuzzleIndex];


/* =========================================================
   GAME STATE
========================================================= */

let selectedCells = [];

let foundWords = new Set();

let isDragging = false;

let bonusWords = new Set();

let hintProgress = 0;

let availableHints = 0;

let revealedHints = new Set();

const WORDS_PER_HINT = 3;

const PUZZLE_PROGRESS_KEY = "pokemonStrandsPuzzleProgressV1";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

const pokemonTypeLineColors = {

    normal: "#9b9b78",
    fire: "#d8671d",
    water: "#4e77d4",
    electric: "#d1aa0f",
    grass: "#5aaa32",
    ice: "#65b8b5",
    fighting: "#a94822",
    poison: "#843582",
    ground: "#bc9844",
    flying: "#8871cc",
    psychic: "#d83d70",
    bug: "#879711",
    rock: "#96842b",
    ghost: "#5c4778",
    dragon: "#5925d8",
    dark: "#554236",
    steel: "#9292aa",
    fairy: "#b96890"

};
/* =========================================================
   HTML ELEMENTS
========================================================= */

const board = document.getElementById("board");

const themeElement = document.getElementById("theme");

const difficultyElement = document.getElementById("difficulty");

const currentWordElement = document.getElementById("current-word");

const messageElement = document.getElementById("message");

const foundWordsElement = document.getElementById("found-words");

const progressElement = document.getElementById("progress");

const clearButton = document.getElementById("clear-button");

const submitButton = document.getElementById("submit-button");

const resetButton = document.getElementById("reset-button");

const previousPuzzleButton = document.getElementById("previous-puzzle");

const nextPuzzleButton = document.getElementById("next-puzzle");

const puzzleNumberElement = document.getElementById("puzzle-number");

const hintProgressElement = document.getElementById("hint-progress");

const hintCountElement = document.getElementById("hint-count");

const hintButton = document.getElementById("hint-button");

const connectionLines = document.getElementById("connection-lines");

const gameView = document.querySelector(".game-container");
const pokedexView = document.getElementById("pokedex-view");
const pokedexButton = document.getElementById("pokedex-button");
const backToGameButton = document.getElementById("back-to-game-button");
const pokedexRegionsElement = document.getElementById("pokedex-regions");
const pokedexOverallElement = document.getElementById("pokedex-overall");

const headerView = document.querySelector(".header-row");
const howToPlayView = document.getElementById("howto-view");
const howToPlayButton = document.getElementById("howto-button");
const closeButton = document.getElementById("close-button");
const closeButtonBtm = document.getElementById("close-button-btm");
//const coolButton = document.getElementById("")

const loginButton = document.getElementById("login-button");
const allPuzzleBtn = document.getElementById("all-puzzles");
const allPuzzleBtn2 = document.getElementById("all-puzzles2");
const indexButton = document.getElementById("back-to-index");

const pkmnInfoBox = document.querySelector(".info-box");
const pkmnInfoContent = document.getElementById("pokemon-info-content");
const closeInfoButton = document.getElementById("close-info-button");

const achievementsBtn = document.getElementById("achievements-button");

function updateHintDisplay() {

    hintProgressElement.textContent =
        `${hintProgress} / ${WORDS_PER_HINT}`;

    hintCountElement.textContent =
        availableHints;


    hintButton.disabled =
        availableHints === 0;

}
/* =========================================================
   PUZZLE PROGRESS SAVE SYSTEM
========================================================= */


/*
    Get all saved puzzle progress.
*/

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


/*
    Save the current puzzle.
*/

function savePuzzleProgress() {

    const allProgress =
        getAllPuzzleProgress();


    allProgress[puzzle.id] = {

        foundWords:
            [...foundWords],

        bonusWords:
            [...bonusWords],

        hintProgress:
            hintProgress,

        availableHints:
            availableHints,

        revealedHints:
            [...revealedHints],

        completed:
            foundWords.size ===
            puzzle.words.length + 1

    };


    localStorage.setItem(
        PUZZLE_PROGRESS_KEY,
        JSON.stringify(allProgress)
    );

    checkAchievementNotifications();
    console.log(
        `Saved progress for Puzzle #${puzzle.id}`
    );
}


/*
    Get saved data for the current puzzle.
*/

function getSavedPuzzleProgress() {

    const allProgress =
        getAllPuzzleProgress();


    return (
        allProgress[puzzle.id] ||
        null
    );
}


/*
    Delete progress for the current puzzle.
*/

function clearSavedPuzzleProgress() {

    const allProgress = getAllPuzzleProgress();


    delete allProgress[puzzle.id];


    localStorage.setItem(
        PUZZLE_PROGRESS_KEY,
        JSON.stringify(allProgress)
    );


    console.log(
        `Cleared progress for Puzzle #${puzzle.id}`
    );
}
async function restorePuzzleProgress() {

    const saved = getSavedPuzzleProgress();
    /*
        No save exists for this puzzle.
    */

    if (!saved) {
        return;
    }


    /*
        Restore basic game state.
    */

    foundWords =
        new Set(
            saved.foundWords || []
        );


    bonusWords =
        new Set(
            saved.bonusWords || []
        );


    hintProgress =
        saved.hintProgress || 0;


    availableHints =
        saved.availableHints || 0;


    revealedHints =
        new Set(
            saved.revealedHints || []
        );


    /*
        Restore solved answers.
    */

    for (const word of foundWords) {

        const path = findWordPath(word);


        if (!path) {

            console.warn(
                `Could not restore path for ${word}`
            );

            continue;
        }


        const cells =
            path
                .map(position => {

                    return document.querySelector(
                        `.cell[data-row="${position.row}"][data-column="${position.column}"]`
                    );

                })
                .filter(Boolean);


        /*
            Restore spangram.
        */

        if (word === puzzle.spangram) {

            cells.forEach(cell => {

                cell.classList.add("spangram");

            });


            createPermanentLine( cells, "spangram-line");
            continue;
        }


        /*
            Restore Pokémon answer.
        */

        const pokemonData =
            await getPokemonData(word);


        const primaryType =
            pokemonData?.primaryType;

        

        cells.forEach(cell => {

            cell.classList.add(
                "found"
            );


            if (primaryType) {

                cell.classList.add(
                    `type-${primaryType}`
                );

            }

        });


        const lineColor =
            pokemonTypeLineColors[
                primaryType
            ];


        createPermanentLine(
            cells,
            "solved-line",
            lineColor
        );

    }


    /*
        Restore revealed hint cells.
    */

    revealedHints.forEach(word => {

        /*
            Don't restore the hint highlight
            if the player already solved it.
        */

        if (foundWords.has(word)) {
            return;
        }


        const path =
            findWordPath(word);


        if (!path) {
            return;
        }


        path.forEach(position => {

            const cell =
                document.querySelector(
                    `.cell[data-row="${position.row}"][data-column="${position.column}"]`
                );


            if (cell) {

                cell.classList.add(
                    "hint"
                );

            }

        });

    });


    /*
        Refresh UI.
    */

    updateFoundWords();

    updateHintDisplay();


    console.log(
        `Restored Puzzle #${puzzle.id}`
    );
}
async function loadPuzzle(index) {

    // Prevent invalid puzzle numbers
    if (index < 0 || index >= puzzles.length) {
        return;
    }

    const selectedPuzzle = puzzles[index];

    // Daily mode can only load today's puzzle
    if (gameMode === "daily") {

        const dailyPuzzle = getDailyPuzzle();

        if (!dailyPuzzle || selectedPuzzle.id !== dailyPuzzle.id) 
            {
            return;
        }
    }

    // Unlimited mode can only load released puzzles
    if (
        gameMode === "unlimited" && !isArchivePuzzleAvailable(selectedPuzzle.id)
    ) {
        return;
    }

    // Change current puzzle
    currentPuzzleIndex = index;

    puzzle = puzzles[currentPuzzleIndex];


    // Reset game state
    selectedCells = [];

    foundWords.clear();

    isDragging = false;
    activePointerId = null;
    lastPointerPosition = null;

    // Update puzzle number
if (gameMode === "daily") {

    puzzleNumberElement.textContent =
        `Daily Puzzle #${puzzle.id}`;

} else {

    puzzleNumberElement.textContent =
        `Puzzle #${puzzle.id}`;
}


    // Update theme
    themeElement.textContent = puzzle.theme;

    // Update difficulty
    difficultyElement.textContent = puzzle.difficulty;

    connectionLines.innerHTML = "";
    // Rebuild board
    createBoard();


    // Reset displays
    updateFoundWords();

    updateCurrentWord();


    messageElement.textContent =
        "Drag through neighboring letters to form a word.";


    // Enable / disable navigation buttons

if (gameMode === "unlimited") {

    const archiveIds = getArchivePuzzles()
        .map(p => p.id);

    const position = archiveIds.indexOf(puzzle.id);

    if (previousPuzzleButton) {
        previousPuzzleButton.disabled = position <= 0;
    }

    if (nextPuzzleButton) {
        nextPuzzleButton.disabled =
            position === -1 ||
            position >= archiveIds.length - 1;
    }

} else {

    if (previousPuzzleButton) {
        previousPuzzleButton.disabled = true;
    }

    if (nextPuzzleButton) {
        nextPuzzleButton.disabled = true;
    }
}

    bonusWords.clear();

hintProgress = 0;

availableHints = 0;
revealedHints.clear();
updateHintDisplay();

/*
    Restore saved progress if this puzzle
    has been played before.
*/

await restorePuzzleProgress();
}

function findWordPath(word) {

    const rows = puzzle.grid.length;
    const columns = puzzle.grid[0].length;

    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0], [1, 1]
    ];


    function search(row, column, letterIndex, path, visited) {

        if (
            row < 0 ||
            row >= rows ||
            column < 0 ||
            column >= columns
        ) {
            return null;
        }


        const key = `${row},${column}`;


        if (visited.has(key)) {
            return null;
        }


        if (
            puzzle.grid[row][column] !==
            word[letterIndex]
        ) {
            return null;
        }


        const newPath = [
            ...path,
            { row, column }
        ];


        if (letterIndex === word.length - 1) {
            return newPath;
        }


        const newVisited = new Set(visited);

        newVisited.add(key);


        for (const [rowChange, columnChange] of directions) {

            const result = search(
                row + rowChange,
                column + columnChange,
                letterIndex + 1,
                newPath,
                newVisited
            );


            if (result) {
                return result;
            }
        }


        return null;
    }


    for (let row = 0; row < rows; row++) {

        for (let column = 0; column < columns; column++) {

            if (puzzle.grid[row][column] === word[0]) {

                const result = search(
                    row,
                    column,
                    0,
                    [],
                    new Set()
                );


                if (result) {
                    return result;
                }

            }

        }

    }


    return null;
}



/* =========================================================
   CREATE BOARD
========================================================= */

function createBoard() {

    board.innerHTML = "";

    themeElement.textContent = puzzle.theme;
    difficultyElement.textContent = puzzle.difficulty;

    puzzle.grid.forEach((row, rowIndex) => {

        row.forEach((letter, columnIndex) => {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            cell.textContent = letter;

            cell.dataset.row = rowIndex;
            cell.dataset.column = columnIndex;


            // Pointer Events support mouse, touch, and stylus.
            // Individual taps can extend an existing selection, too.
            cell.addEventListener("pointerdown", (event) => {
                if (event.button !== 0 || activePointerId !== null) return;
                if (cell.classList.contains("found") ||
                    cell.classList.contains("spangram")) return;

                event.preventDefault();
                activePointerId = event.pointerId;
                isDragging = true;
                lastPointerPosition = {
                    x: event.clientX,
                    y: event.clientY
                };

                const lastCell = selectedCells[selectedCells.length - 1];

                if (!lastCell) {
                    startSelection(cell);
                } else if (cell !== lastCell) {
                    if (cellsAreAdjacent(lastCell, cell)) {
                        addCell(cell);
                    } else {
                        // A non-adjacent tap begins a new word.
                        startSelection(cell);
                    }
                }

                // Keep receiving pointermove even when the finger moves
                // outside the original cell.
                try {
                    board.setPointerCapture(event.pointerId);
                } catch (error) {
                    console.debug("Pointer capture unavailable:", error);
                }
            });


            board.appendChild(cell);

        });

    });

}


/* =========================================================
   START SELECTING
========================================================= */

function startSelection(cell) {

    /*
       Don't allow already solved cells
       to start another word.
    */

    if (
        cell.classList.contains("found") ||
        cell.classList.contains("spangram")
    ) {
        return;
    }


    clearSelection();

    isDragging = true;

    selectedCells.push(cell);

    cell.classList.add("selected");

    updateCurrentWord();

    drawSelectionLine();
}

function getCellCenter(cell) {
    
    const boardRect = board.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();

    return {
        x: cellRect.left - boardRect.left + cellRect.width / 2,

        y: cellRect.top - boardRect.top + cellRect.height / 2
    };
}

function drawSelectionLine() {

    /*
        Remove the previous temporary line.
    */

    const oldLine =
        connectionLines.querySelector(
            ".selection-line"
        );

    if (oldLine) {
        oldLine.remove();
    }


    /*
        We need at least 2 letters
        before a line can exist.
    */

    if (selectedCells.length < 2) {
        return;
    }


    const points =
        selectedCells.map(cell => {

            const center =
                getCellCenter(cell);

            return `${center.x},${center.y}`;

        }).join(" ");


    const polyline =
        document.createElementNS(
            SVG_NAMESPACE,
            "polyline"
        );


    polyline.setAttribute(
        "points",
        points
    );


    polyline.classList.add(
        "selection-line"
    );


    connectionLines.appendChild(
        polyline
    );
}

function createPermanentLine(
    cells,
    cssClass,
    color = null
) {

    if (cells.length < 2) {
        return;
    }


    const points =
        cells.map(cell => {

            const center =
                getCellCenter(cell);

            return `${center.x},${center.y}`;

        }).join(" ");


    const polyline =
        document.createElementNS(
            SVG_NAMESPACE,
            "polyline"
        );


    polyline.setAttribute(
        "points",
        points
    );


    polyline.classList.add(
        cssClass
    );


    if (color) {

        polyline.style.stroke =
            color;

    }


    connectionLines.appendChild(
        polyline
    );
}
function getCellUnderPointer(event) {
    const element = document.elementFromPoint(
        event.clientX,
        event.clientY
    );

    const cell = element?.closest(".cell") || null;
    return cell && board.contains(cell) ? cell : null;
}

/* =========================================================
   ADD LETTER
========================================================= */

function addCell(cell) {

    if (selectedCells.length === 0) {
        return;
    }

    /*
       Don't use solved letters again.
    */

    if (
        cell.classList.contains("found") ||
        cell.classList.contains("spangram")
    ) {
        return;
    }


    const lastCell =
        selectedCells[selectedCells.length - 1];


    /*
       Ignore the same cell.
    */

    if (cell === lastCell) {
        return;
    }


    /*
       Allow player to drag backwards one letter.
    */

    if (
        selectedCells.length >= 2 &&
        cell === selectedCells[selectedCells.length - 2]
    ) {

        const removedCell = selectedCells.pop();

        removedCell.classList.remove("selected");

        updateCurrentWord();

        drawSelectionLine();

        return;

    }


    /*
       Don't reuse a letter in the same word.
    */

    if (selectedCells.includes(cell)) {
        return;
    }


    /*
       Make sure the new cell is touching
       the previous one.
    */

    if (!cellsAreAdjacent(lastCell, cell)) {
        return;
    }


    selectedCells.push(cell);

    cell.classList.add("selected");

    updateCurrentWord();

    drawSelectionLine();
}


/* =========================================================
   CHECK ADJACENCY
========================================================= */

function cellsAreAdjacent(cell1, cell2) {

    const row1 = Number(cell1.dataset.row);
    const col1 = Number(cell1.dataset.column);

    const row2 = Number(cell2.dataset.row);
    const col2 = Number(cell2.dataset.column);


    const rowDifference =
        Math.abs(row1 - row2);

    const columnDifference =
        Math.abs(col1 - col2);


    /*
       Horizontal, vertical, and diagonal
       movement are all allowed.
    */

    return (
        rowDifference <= 1 &&
        columnDifference <= 1 &&
        !(rowDifference === 0 && columnDifference === 0)
    );

}


/* =========================================================
   GET CURRENT WORD
========================================================= */

function getCurrentWord() {

    return selectedCells
        .map(cell => cell.textContent)
        .join("");

}


/* =========================================================
   UPDATE WORD DISPLAY
========================================================= */

function updateCurrentWord() {

    const word = getCurrentWord();

    if (word.length === 0) {

        currentWordElement.textContent =
            "Select letters";

    } else {

        currentWordElement.textContent = word;

    }

}


/* =========================================================
   FINISH DRAGGING
========================================================= */

// Track a single active pointer. Tap-by-tap selection is retained
// after lifting a finger; Submit/Clear keep their existing behavior.
let activePointerId = null;
let lastPointerPosition = null;

board.addEventListener("pointermove", (event) => {
    if (!isDragging || event.pointerId !== activePointerId) return;

    event.preventDefault();

    const current = { x: event.clientX, y: event.clientY };
    const previous = lastPointerPosition || current;
    const distance = Math.hypot(current.x - previous.x, current.y - previous.y);

    // Sample along the motion so fast swipes don't skip a letter.
    const steps = Math.max(1, Math.ceil(distance / 8));

    for (let step = 1; step <= steps; step++) {
        const fraction = step / steps;
        const cell = getCellUnderPointer({
            clientX: previous.x + (current.x - previous.x) * fraction,
            clientY: previous.y + (current.y - previous.y) * fraction
        });

        if (cell && board.contains(cell)) {
            addCell(cell); // Existing adjacency and backtracking checks.
        }
    }

    lastPointerPosition = current;
});

function finishPointerSelection(event) {
    if (event.pointerId !== activePointerId) return;

    isDragging = false;
    activePointerId = null;
    lastPointerPosition = null;

    try {
        if (board.hasPointerCapture(event.pointerId)) {
            board.releasePointerCapture(event.pointerId);
        }
    } catch (error) {
        console.debug("Pointer capture already released:", error);
    }
}

document.addEventListener("pointerup", finishPointerSelection);
document.addEventListener("pointercancel", finishPointerSelection);


/* =========================================================
   SUBMIT WORD
========================================================= */

async function submitWord() {
    const word = getCurrentWord();

    if (word.length === 0) {
        messageElement.textContent = "Select some letters first.";
        return;
    }

    if (word === puzzle.spangram) {
        if (foundWords.has(word)) {
            messageElement.textContent = "You already found that word.";
            clearSelection();
            return;
        }

        await markWordAsFound(true, word);
        foundWords.add(word);

        savePuzzleProgress();

        messageElement.textContent = `Spangram found: ${word}!`;
        updateFoundWords();
        clearSelection();
        checkWin();
        return;
    }

    if (puzzle.words.includes(word)) {
        if (foundWords.has(word)) {
            messageElement.textContent = "You already found that word.";
            clearSelection();
            return;
        }

        await markWordAsFound(false, word);
        await discoverPokemon(word);
        foundWords.add(word);

        savePuzzleProgress();

        messageElement.textContent = `Found ${word}!`;
        updateFoundWords();
        clearSelection();
        checkWin();
        return;
    }

const hintCategories = await getHintWordCategories(word);

    if (hintCategories.length > 0) {
        if (bonusWords.has(word)) {
            messageElement.textContent = `${word} already counted toward a hint.`;
            clearSelection();
            return;
        }

        bonusWords.add(word);
        hintProgress++;
        const sourceLabel = hintCategories.join(", ");

        if (hintProgress >= WORDS_PER_HINT) {
            availableHints++;
            hintProgress = 0;
            messageElement.textContent =
                `${word} found (${sourceLabel})! You earned a hint!`;
        } else {
            messageElement.textContent =
                `${word} found (${sourceLabel})! Hint progress: ${hintProgress}/${WORDS_PER_HINT}`;
        }

        savePuzzleProgress();
        updateHintDisplay();
        clearSelection();
        return;
}
    messageElement.textContent =
        `${word} doesn't count toward this puzzle or hint progress.`;
    clearSelection();

}


/* =========================================================
   MARK CELLS AS SOLVED
========================================================= */

async function markWordAsFound(
    isSpangram,
    pokemonName
) {

    /*
        IMPORTANT:
        Save the path now.

        selectedCells gets cleared later,
        so we need our own copy.
    */

    const solvedCells =
        [...selectedCells];


    /*
        SPANGRAM
    */

    if (isSpangram) {

        solvedCells.forEach(cell => {

            cell.classList.remove(
                "selected"
            );

            cell.classList.add(
                "spangram"
            );

        });


        createPermanentLine(
            solvedCells,
            "spangram-line"
        );


        removeSelectionLine();

        return;
    }


    /*
        NORMAL POKEMON ANSWER
    */
    const pokemonData =
        await getPokemonData(
            pokemonName
        );


    const primaryType =
        pokemonData?.primaryType;


    solvedCells.forEach(cell => {

        cell.classList.remove(
            "selected"
        );

        cell.classList.add(
            "found"
        );


        if (primaryType) {

            cell.classList.add(
                `type-${primaryType}`
            );

        }

    });


    /*
        Add permanent type-colored line.
    */

    const lineColor =
        pokemonTypeLineColors[
            primaryType
        ];


    createPermanentLine(
        solvedCells,
        "solved-line",
        lineColor
    );


    removeSelectionLine();
} 

/* =========================================================
   CLEAR CURRENT SELECTION
========================================================= */

function clearSelection() {

    selectedCells.forEach(cell => {

        cell.classList.remove("selected");

    });


    selectedCells = [];

    updateCurrentWord();

    removeSelectionLine();
}

function removeSelectionLine() {

    const selectionLine =
        connectionLines.querySelector(
            ".selection-line"
        );


    if (selectionLine) {

        selectionLine.remove();

    }
}
/* =========================================================
   UPDATE FOUND WORD LIST
========================================================= */

function updateFoundWords() {

    foundWordsElement.innerHTML = "";


    if (foundWords.size === 0) {

        const message =
            document.createElement("p");

        message.classList.add("empty-message");

        message.textContent =
            "No words found yet.";

        foundWordsElement.appendChild(message);

    }


    foundWords.forEach(word => {

        const pill =
            document.createElement("div");

        pill.classList.add("word-pill");


        if (word === puzzle.spangram) {

            pill.classList.add(
                "spangram-pill"
            );
        }
       

        pill.textContent = word;

        foundWordsElement.appendChild(pill);

    });


    const totalAnswers =
        puzzle.words.length + 1;


    progressElement.textContent =
        `${foundWords.size} / ${totalAnswers} found`;

}

function useHint() {

    if (availableHints <= 0) {
        return;
    }


    /*
       Get answers the player hasn't found.
    */

const unfoundThemeWords =
    puzzle.words.filter(word =>
        !foundWords.has(word)
    );

let unfoundAnswers;


/*
    Prefer normal theme words.

    Only include the spangram once every
    normal theme word has been found.
*/

if (unfoundThemeWords.length > 0) {

    unfoundAnswers =
        unfoundThemeWords;

} else if (
    !foundWords.has(puzzle.spangram)
) {

    unfoundAnswers = [
        puzzle.spangram
    ];

} else {

    unfoundAnswers = [];
}


    if (unfoundAnswers.length === 0) {

        messageElement.textContent =
            "You've already found everything!";

        return;
    }


    /*
       For now, choose a random unfound answer.
    */

    const randomIndex =
        Math.floor(
            Math.random() *
            unfoundAnswers.length
        );


    const hintWord =
        unfoundAnswers[randomIndex];

    revealedHints.add(hintWord);
    /*
       Find that word on the board.
    */

    const path =
        findWordPath(hintWord);


    if (!path) {

        console.error(
            `Could not find ${hintWord} in the puzzle.`
        );

        return;
    }


    /*
       Highlight every letter belonging
       to the answer.
    */

    path.forEach(position => {

        const cell =
            document.querySelector(
                `.cell[data-row="${position.row}"][data-column="${position.column}"]`
            );


        if (cell) {
            cell.classList.add("hint");
        }

    });


    availableHints--;

    revealedHints.add(hintWord);

    updateHintDisplay();


    messageElement.textContent =
        "Hint revealed! These letters form one of the remaining answers.";

}
/* =========================================================
   ALL PUZZLES
========================================================= */

//function renderPuzzleBtns(){
//    const puzzleID = {};
//    const puzzleName = {};
//}

/* =========================================================
   POKEDEX
========================================================= */

const POKEDEX_REGIONS = [
    { name: "Kanto", start: 1, end: 151 },
    { name: "Johto", start: 152, end: 251 },
    { name: "Hoenn", start: 252, end: 386 },
    { name: "Sinnoh", start: 387, end: 493 },
    { name: "Unova", start: 494, end: 649 },
    { name: "Kalos", start: 650, end: 721 },
    { name: "Alola", start: 722, end: 809 },
    { name: "Galar", start: 810, end: 905 },
    { name: "Paldea", start: 906, end: 1025 }
];

const TYPE_COLORS = {
    normal: "#A8A77A", fire: "#EE8130", water: "#6390F0",
    electric: "#F7D02C", grass: "#7AC74C", ice: "#96D9D6",
    fighting: "#C22E28", poison: "#A33EA1", ground: "#E2BF65",
    flying: "#A98FF3", psychic: "#F95587", bug: "#A6B91A",
    rock: "#B6A136", ghost: "#735797", dragon: "#6F35FC",
    dark: "#705746", steel: "#B7B7CE", fairy: "#D685AD"
};

function renderPokedex() {
    const discoveredByName = getDiscoveredPokemon();
    const discoveredById = {};

    Object.values(discoveredByName).forEach(pokemon => {
        if (pokemon?.id) discoveredById[pokemon.id] = pokemon;
    });

    const discoveredTotal = Object.keys(discoveredById)
        .map(Number)
        .filter(id => id >= 1 && id <= 1025)
        .length;

    pokedexOverallElement.textContent =
        `${discoveredTotal} / 1025 discovered`;

    pokedexRegionsElement.innerHTML = "";

    POKEDEX_REGIONS.forEach(region => {
        const section = document.createElement("section");
        section.classList.add("pokedex-region");

        const regionTotal = region.end - region.start + 1;
        let regionFound = 0;
        for (let id = region.start; id <= region.end; id++) {
            if (discoveredById[id]) regionFound++;
        }
    section.id = `region-${region.name.toLocaleLowerCase()}`;

        const heading = document.createElement("div");
        heading.classList.add("pokedex-region-title");
        heading.innerHTML =
            `<h2>${region.name}</h2><span class="pokedex-count">${regionFound} / ${regionTotal}</span> <button class="pokedex-back-btn">Back to Puzzle</button>`;
            
        const backButton = heading.querySelector(".pokedex-back-btn");
        backButton.addEventListener("click", closePokedex);

        section.appendChild(heading);

        const grid = document.createElement("div");
        grid.classList.add("pokedex-grid");

        for (let id = region.start; id <= region.end; id++) {
            grid.appendChild(createPokedexEntry(id, discoveredById[id]));
        }

        section.appendChild(grid);
        pokedexRegionsElement.appendChild(section);
        
    });
}
    const regionButtons = document.querySelectorAll("#region-container button");

regionButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const regionName =
                button.dataset.region;

            const regionSection =
                document.getElementById(
                    `region-${regionName}`
                );

            if (regionSection) {

                regionSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }
    );

});

function createPokedexEntry(id, pokemon) {
    const entry = document.createElement("article");
    entry.classList.add("pokedex-entry");

    const number = document.createElement("div");
    number.classList.add("pokedex-number");
    number.textContent = `#${String(id).padStart(3, "0")}`;
    entry.appendChild(number);

    if (!pokemon) {
        const unknown = document.createElement("div");
        unknown.classList.add("pokedex-unknown");
        unknown.textContent = "?";
        entry.appendChild(unknown);

        const name = document.createElement("div");
        name.classList.add("pokedex-name");
        name.textContent = "???";
        entry.appendChild(name);
        return entry;
    }

    entry.classList.add("discovered");
    entry.style.setProperty(
        "--type-color",
        TYPE_COLORS[pokemon.primaryType] || "#999999"
    );

    if (pokemon.sprite) {
        const image = document.createElement("img");
        image.classList.add("pokedex-sprite");
        image.src = pokemon.sprite;
        image.alt = pokemon.displayName || pokemon.name;
        image.loading = "lazy";
        entry.appendChild(image);
    }

    const name = document.createElement("div");
    name.classList.add("pokedex-name");
    name.textContent = pokemon.displayName || pokemon.name;
    entry.appendChild(name);

    const type = document.createElement("div");
    type.classList.add("pokedex-type");
    type.textContent = (pokemon.types || []).join(" / ");
    entry.appendChild(type);

    entry.addEventListener(
        "click", () => {
            openInfo(id, pokemon);
        }
    );
    return entry;
}

function openPkmnInfo(id, pokemon) {
    const information = document.createElement("div");

    information.classList.add("pokedex-information");
    information.classList.add("discovered");

    const numberInfo = document.createElement("div");

    numberInfo.classList.add("pokedex-number-info");
    numberInfo.textContent = `#${String(id).padStart(3, "0")}`;
    information.appendChild(numberInfo);

    const nameInfo = document.createElement("h2");

    nameInfo.classList.add("pokedex-info-name");
    nameInfo.textContent = pokemon.displayName || pokemon.name;

    information.appendChild(nameInfo);

    const typeInfo = document.createElement("p");

    typeInfo.classList.add("pokedex-info-type");
    typeInfo.textContent = `Type: ${(pokemon.types || []).join(" / ")}`;

    information.appendChild(typeInfo);

        information.style.setProperty(
        "--type-color",
        TYPE_COLORS[pokemon.primaryType] || "#999999"
    );
    const types = pokemon.types?.length
    ? pokemon.types
    : [pokemon.primaryType];

const primaryColor = TYPE_COLORS[types[0]] || "#999";
const secondaryColor = TYPE_COLORS[types[1]] || primaryColor;

const typeDisplay = information.querySelector(".pokedex-info-type");

typeDisplay.style.setProperty("--primary-type-color", primaryColor);
typeDisplay.style.setProperty("--secondary-type-color", secondaryColor);

typeDisplay.textContent = types.filter(Boolean).join(" / ");

        if (pokemon.sprite) {
        const imageInfo = document.createElement("img");

        imageInfo.classList.add("pokedex-info-sprite");
        imageInfo.src = pokemon.sprite;
        imageInfo.alt = pokemon.displayName || pokemon.name;

        information.appendChild(imageInfo);
    }


    appendPokedexDetails(information, pokemon.id ?? id);

    return information;
}

function openInfo(id, pokemon) {
    pkmnInfoContent.innerHTML = "";

    const information =  openPkmnInfo(id, pokemon);
    pkmnInfoContent.appendChild(information);

   // pokedexView.classList.add("hidden");
    pkmnInfoBox.classList.remove("hidden");

}

function closeInfo(){
    pkmnInfoBox.classList.add("hidden");
    //pokedexView.classList.remove("hidden");
}
closeInfoButton.addEventListener("click", closeInfo);

function openPokedex() {
    renderPokedex();
    gameView.classList.add("hidden");
    headerView.classList.add("hidden");
    pokedexView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function closePokedex() {
    pokedexView.classList.add("hidden");
    gameView.classList.remove("hidden");
    headerView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRules() {
    const newRule = document.createElement("div");

    newRule.id = "rule-box";
    newRule.classList.add("hidden");
    newRule.textContent = "How to Play!";

    const ruleBox = document.querySelector('#howto-view');
    ruleBox.appendChild(newRule);  
}


function openRules() {
    renderRules();
     gameView.classList.add("hidden");
     headerView.classList.add("hidden");
     howToPlayView.classList.remove("hidden");
}

function closeRules() {
    howToPlayView.classList.add("hidden");
    gameView.classList.remove("hidden");
    headerView.classList.remove("hidden");
}

/* =========================================================
   CHECK FOR WIN
========================================================= */
function showCompletedAlert() {
    document.getElementById("completedAlert");
    if (gameMode === "daily") {
    renderDailyResultsGrid();
}
    document.getElementById("completedAlert").classList.remove("hidden");
}

function closeCompletedAlert() {
    document.getElementById("completedAlert").classList.add("hidden");
}

function checkWin() {

    const totalAnswers =
        puzzle.words.length + 1;


    if (foundWords.size === totalAnswers) {


        messageElement.textContent = "Puzzle complete! You found them all!";
        
        showCompletedAlert();

    }

}

/* ==========================================
   SHARE DAILY PUZZLE
========================================== */



async function shareDailyPuzzle() {

    if (gameMode !== "daily") return;

    const results = getDailyResults();

    const shareButton =
        document.getElementById("share-daily-button");

    const shareStatus =
        document.getElementById("share-status");

    const formattedDate = new Date().toLocaleDateString(
        "en-US",
        {
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );

    const puzzleURL = new URL(
        "index.html",
        window.location.href
    ).href;

    const shareText =
        `Pokemon Strands - Daily #${puzzle.id}\n` +
        `${formattedDate}\n\n` +
        `${results.grid}\n\n` +
        `${results.wordsFound}/${results.totalWords} words found\n` +
        `Hints revealed: ${results.hintsRevealed}\n\n` +
        `Can you solve today's puzzle?\n` +
        `${puzzleURL}`;

    try {

        // Copy directly to clipboard
        await navigator.clipboard.writeText(shareText);

        // Update button text
        if (shareButton) {
            shareButton.textContent = "Copied!";
        }

        if (shareStatus) {
            shareStatus.textContent =
                "Results copied to clipboard!";
        }

    } catch (error) {

        console.error("Clipboard error:", error);

        if (shareStatus) {
            shareStatus.textContent =
                "Please copy your results manually.";
        }

        // Fallback for browsers without clipboard access
        window.prompt(
            "Copy your puzzle results:",
            shareText
        );
    }
}



/* ==========================================
   SHARE BUTTON EVENT
========================================== */

const shareDailyButton =
    document.getElementById("share-daily-button");

if (shareDailyButton) {

    shareDailyButton.addEventListener(
        "click",
        shareDailyPuzzle
    );

}

/* ==========================================
   DAILY PUZZLE EMOJI RESULTS
========================================== */

function getDailyResults() {

    // Normalize words so spaces, hyphens and
    // capitalization don't affect comparisons.
    const normalizeWord = word =>
        String(word).toUpperCase().replace(/[^A-Z]/g, "");

    const spangram = normalizeWord(puzzle.spangram);

    const themeWords = new Set(
        puzzle.words.map(normalizeWord)
    );

    const results = [];

    // Sets preserve the order words were found.
    for (const word of foundWords) {

        const normalized = normalizeWord(word);

        if (normalized === spangram) {
            results.push("🟨");
        }
        else if (themeWords.has(normalized)) {
            results.push("🟦");
        }
    }

    // Split the results into rows of 5 squares.
    const rows = [];

    for (let i = 0; i < results.length; i += 5) {
        rows.push(
            results.slice(i, i + 5).join("")
        );
    }

    return {
        grid: rows.join("\n"),
        wordsFound: results.length,
        totalWords: puzzle.words.length + 1,
        hintsRevealed: revealedHints.size
    };
}

/* ==========================================
   DISPLAY RESULTS IN COMPLETION POPUP
========================================== */

function renderDailyResultsGrid() {

    if (gameMode !== "daily") return;

    const results = getDailyResults();

    const gridElement =
        document.getElementById("daily-results-grid");

    const hintsElement =
        document.getElementById("daily-results-hints");

    if (gridElement) {
        gridElement.textContent = results.grid;
    }

    if (hintsElement) {
        hintsElement.textContent =
            `${results.wordsFound}/${results.totalWords} words found` +
            ` • ${results.hintsRevealed} hints revealed`;
    }
}


/* =========================================================
   RESET GAME
========================================================= */

function resetGame() {
    clearSavedPuzzleProgress();
    
    selectedCells = [];

    foundWords.clear();

    isDragging = false;
    activePointerId = null;
    lastPointerPosition = null;

    bonusWords.clear();

    revealedHints.clear();

    hintProgress = 0;

    availableHints = 0;

    connectionLines.innerHTML = "";

    document
        .querySelectorAll(".cell")
        .forEach(cell => {

            cell.className = "cell";

        });


    messageElement.textContent =
        "Drag through neighboring letters to form a word.";


    updateCurrentWord();

    updateFoundWords();

    updateHintDisplay();

    closeConfirmReset();
}
function showConfirmReset() {
    document.getElementById("confirmReset");
    document.getElementById("confirmReset").classList.remove("hidden");
}

function closeConfirmReset() {
    document.getElementById("confirmReset").classList.add("hidden");
}


/* =========================================================
   BUTTON EVENTS
========================================================= */
if (submitButton){
submitButton.addEventListener(
    "click",
    submitWord
);
}

if (clearButton){
clearButton.addEventListener(
    "click",
    () => {

        clearSelection();

        messageElement.textContent =
            "Selection cleared.";

    }
);}


if (resetButton){ resetButton.addEventListener(
    "click",
    showConfirmReset
);}

const pkmnSp = document.querySelector(".pokedex-entry");
if (pkmnSp){
    pkmnSp.addEventListener(
        "click", 
        () => {
        console.log("you hit me"); 
    }
    );}



function navigateArchivePuzzle(direction) {

    if (gameMode !== "unlimited") return;

    const archive = getArchivePuzzles();

    const currentPosition = archive.findIndex(
        p => p.id === puzzle.id
    );

    const nextPosition = currentPosition + direction;

    if (
        nextPosition < 0 ||
        nextPosition >= archive.length
    ) {
        return;
    }

    const nextPuzzle = archive[nextPosition];

    // Navigate using the puzzle ID
    window.location.href =
        `puzzle.html?puzzle=${nextPuzzle.id}`;
}

if (previousPuzzleButton) {
    previousPuzzleButton.addEventListener("click", () => {
        navigateArchivePuzzle(-1);
    });
}

if (nextPuzzleButton) {
    nextPuzzleButton.addEventListener("click", () => {
        navigateArchivePuzzle(1);
    });
}

if (hintButton) {
hintButton.addEventListener(
    "click",
    useHint
);}

if (pokedexButton){
pokedexButton.addEventListener(
    "click", openPokedex);}
//backToGameButton.addEventListener("click", closePokedex);
if (howToPlayButton) {
howToPlayButton.addEventListener(
    "click", openRules);
}
if (closeButton) {
closeButton.addEventListener(
    "click", closeRules);
}
if (closeButtonBtm) {
closeButtonBtm.addEventListener(
    "click", closeRules);
}

//loginButton.addEventListener("click",  (event) => {
//  event.preventDefault(); 
//  window.location.href = 'http://127.0.0.1:5500/login.html'; });

if(allPuzzleBtn2) {
    allPuzzleBtn2.addEventListener("click", (event) => {
        event.preventDefault();
        window.location.href = 'all-puzzles.html';});
    }

if (allPuzzleBtn) {
allPuzzleBtn.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = 'all-puzzles.html';});   
}


if (indexButton) {
indexButton.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = 'index.html'; });
}

if (achievementsBtn) {
    achievementsBtn.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = 'achievements.html';});  
}
const dailyPuzzleBtn = document.getElementById("daily-puzzle-button");

if (dailyPuzzleBtn) {
dailyPuzzleBtn.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = 'index.html'; });
}

const accountBtn = document.getElementById("account-button");

if (accountBtn) {
    accountBtn.addEventListener("click", (event) => {
        event.preventDefault();
        window.location.href = 'account.html';
    });
}
// document.getElementById("daily-puzzle-button")
//     ?.addEventListener("click", () => {

//         const dailyPuzzle = getDailyPuzzle(puzzles);

//         if (!dailyPuzzle) return;

//         const index = puzzles.findIndex(
//             puzzle => puzzle.id === dailyPuzzle.id
//         );

//         if (index === -1) return;

//         currentPuzzleIndex = index;

//         // Call your existing puzzle loading function here.
//         loadPuzzle(currentPuzzleIndex);

//     });
/* =========================================================
   START GAME
========================================================= */

function startGame() {

    let startingPuzzleIndex = -1;

    /* ==================================
       DAILY PUZZLE MODE
    ================================== */

    if (gameMode === "daily") {
        const dailyDateElement =
    document.getElementById("daily-puzzle-date");

if (dailyDateElement) {
    dailyDateElement.textContent =
        new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });
}
        const dailyPuzzle = getDailyPuzzle();

        if (dailyPuzzle) {

            startingPuzzleIndex = puzzles.findIndex(
                p => p.id === dailyPuzzle.id
            );

            console.log(
                `Today's Daily Puzzle: #${dailyPuzzle.id}`
            );

        } else {

            puzzleNumberElement.textContent =
                "Daily Puzzle Unavailable";

            messageElement.textContent =
                "Today's puzzle hasn't been added yet.";

        }
    }

    /* ==================================
       UNLIMITED PUZZLE MODE
    ================================== */

    else if (gameMode === "unlimited") {

        const urlParameters =
            new URLSearchParams(window.location.search);

        const requestedId =
            Number(urlParameters.get("puzzle"));

        if (
            urlParameters.has("puzzle") &&
            Number.isInteger(requestedId) &&
            isArchivePuzzleAvailable(requestedId)
        ) {

            startingPuzzleIndex = puzzles.findIndex(
                p => p.id === requestedId
            );

        } else {

            // No valid released puzzle was requested
            window.location.replace("all-puzzles.html");
            return;
        }
    }

    /* ==================================
       LOAD THE SELECTED PUZZLE
    ================================== */

    if (startingPuzzleIndex !== -1) {
        loadPuzzle(startingPuzzleIndex);
    }

    // Keep your existing hint word bank
    loadHintWordBank()
        .catch(error => {
            console.error(
                "Could not finish loading hint word bank:",
                error
            );
        });
}

startGame();
