
/* ==========================================
   DAILY PUZZLE SYSTEM
========================================== */

// November 1, 2026
const DAILY_START_DATE = Date.UTC(2026, 11, 1);

const MILLISECONDS_PER_DAY = 86400000;

// Get today's daily puzzle number.
// Nov 1 = #1, Nov 2 = #2, Dec 1 = #31.
function getDailyPuzzleNumber() {

    const today = new Date();

    // Use the player's local calendar date
    const todayDate = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const daysSinceStart = Math.floor(
        (todayDate - DAILY_START_DATE) /
        MILLISECONDS_PER_DAY
    );

    return daysSinceStart + 1;
}

// Get today's daily puzzle
function getDailyPuzzle() {

    const dailyNumber = getDailyPuzzleNumber();

    if (dailyNumber < 1) return null;

    return puzzles.find(
        puzzle => puzzle.id === dailyNumber
    ) || null;
}

// Only older puzzles belong in the archive
function getArchivePuzzles() {

    const dailyNumber = getDailyPuzzleNumber();

    return puzzles
        .filter(puzzle =>
            puzzle.id < dailyNumber
        )
        .sort((a, b) => a.id - b.id);
}

// Check if a puzzle is available in Unlimited mode
function isArchivePuzzleAvailable(puzzleId) {

    return getArchivePuzzles().some(
        puzzle => puzzle.id === puzzleId
    );
}
