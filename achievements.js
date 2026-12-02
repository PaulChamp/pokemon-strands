const PUZZLE_PROGRESS_KEY = "pokemonStrandsPuzzleProgressV1";

const DISCOVERED_POKEMON_KEY = "discoveredPokemonV1";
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

function getDiscoveredPokemon() {

    try {

        return JSON.parse(
            localStorage.getItem(
                DISCOVERED_POKEMON_KEY
            )
        ) || {};

    } catch (error) {

        console.error(
            "Could not load discovered Pokemon:",
            error
        );

        return {};
    }
}

function getAchievementStats() {

    const puzzleProgress = getAllPuzzleProgress();
    const discoveredPokemon = getDiscoveredPokemon();


    // Count completed puzzles
    const completedPuzzles = Object.values(
        puzzleProgress
    ).filter(progress => progress.completed).length;


    // Count discovered Pokemon
    const discoveredCount =
        Object.keys(discoveredPokemon).length;


    return {
        completedPuzzles: completedPuzzles,
        discoveredPokemon: discoveredCount,
        discoveredData: discoveredPokemon
    };
}




/* =========================================================
   SPECIAL ACHIEVEMENT PROGRESS
========================================================= */


/* =========================================================
   RENDER PAGE
========================================================= */

function createAchievementCard(achievement, stats) {

    const card = document.createElement("div");
    card.classList.add("achievement-card");

    // Check whether this achievement tracks numeric progress
    const hasProgress =
        typeof achievement.progress === "function" &&
        Number.isFinite(achievement.target) &&
        achievement.target > 0;

    let current = 0;
    let target = 0;
    let unlocked = false;

    if (hasProgress) {
        target = achievement.target;

        current = Math.max(0, Number(achievement.progress(stats)) || 0);

        unlocked = current >= target;

    } else if (typeof achievement.requirement === "function") {

        unlocked = achievement.requirement(stats);
    }

    card.classList.add(
        unlocked
            ? "achievement-unlocked"
            : "achievement-locked"
    );

    // Achievement name
    const name = document.createElement("h3");
    name.textContent = achievement.name;

    // Description
    const description = document.createElement("p");
    description.textContent = achievement.description;

    // Status
    const status = document.createElement("span");
    status.classList.add("achievement-status");
const percentage = Math.min( 100, (current / target) * 100);
    status.textContent = unlocked
        ? "Unlocked"
        : `Locked🔒${Math.round(percentage)}%`;

    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(status);

    // Progress bar
    if (hasProgress) {
        const percentage = Math.min( 100, (current / target) * 100);

        const progressContainer = document.createElement("div");
        progressContainer.classList.add("achievement-progress");

        const progressBar = document.createElement("div");
        progressBar.classList.add("achievement-progress-bar");

        const progressFill = document.createElement("div");
        progressFill.classList.add("achievement-progress-fill");

        progressFill.style.width = `${percentage}%`;

// Set progress bar color based on completion
        if (percentage >= 100) {
         progressFill.classList.add("progress-green");
        }
        else if (percentage >= 50) {
         progressFill.classList.add("progress-yellow");
        }
        else if (percentage >= 25) {
         progressFill.classList.add("progress-orange");
        }
        else {
         progressFill.classList.add("progress-red");
        }

        const progressText = document.createElement("span");
        progressText.classList.add("achievement-progress-text");

        progressText.textContent =
            `${Math.min(current, target)} / ${target}`;

        progressBar.appendChild(progressFill);

        progressContainer.appendChild(progressBar);
        progressContainer.appendChild(progressText);

        card.appendChild(progressContainer);
    }

    return card;
}

function renderAchievementCategory(
    title,
    achievements,
    stats,
    container
) {

    const section =
        document.createElement("section");

    section.classList.add(
        "achievement-category"
    );


    const heading =
        document.createElement("h2");

    heading.textContent = title;


    const achievementList =
        document.createElement("div");

    achievementList.classList.add(
        "achievement-list"
    );


    achievements.forEach(
        achievement => {

            const card =
                createAchievementCard(
                    achievement,
                    stats
                );

            achievementList.appendChild(
                card
            );

        }
    );


    section.appendChild(heading);
    section.appendChild(
        achievementList
    );

    container.appendChild(section);
}

function renderAchievements() {

    const container =
        document.getElementById(
            "achievements-container"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    const stats =
        getAchievementStats();


    renderAchievementCategory(
        "Puzzle Achievements",
        puzzleAchievements,
        stats,
        container
    );


    renderAchievementCategory(
        "Pokedex Achievements",
        pokedexAchievements,
        stats,
        container
    );


    renderAchievementCategory(
        "Pokemon Achievements",
        pokemonAchievements,
        stats,
        container
    );
}
function renderAchievementHistory() {
    const container = document.getElementById(
        "achievement-history"
    );

    if (!container) return;

    container.innerHTML = "";

    const history = getNotifiedAchievements();

    const allAchievements = [
        ...puzzleAchievements,
        ...pokedexAchievements,
        ...pokemonAchievements
    ];

    const unlockedAchievements = allAchievements
        .filter(achievement =>
            Object.hasOwn(history, achievement.id)
        )
        .map(achievement => ({
            ...achievement,
            unlockedAt: history[achievement.id]?.unlockedAt || null
        }))
        .sort((a, b) => {
            const dateA = a.unlockedAt
                ? new Date(a.unlockedAt).getTime()
                : 0;

            const dateB = b.unlockedAt
                ? new Date(b.unlockedAt).getTime()
                : 0;

            return dateB - dateA;
        });

    if (unlockedAchievements.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent =
            "No achievements unlocked yet.";

        container.appendChild(emptyMessage);
        return;
    }

    unlockedAchievements.forEach(achievement => {
        const card = document.createElement("div");
        card.className = "achievement-history-card";

        const icon = document.createElement("img");
        icon.src = "./pokeball.png";
        icon.alt = "";
        icon.className = "achievement-history-icon";

        const content = document.createElement("div");
        content.className = "achievement-history-content";

        const name = document.createElement("h3");
        name.textContent = achievement.name;

        const description = document.createElement("p");
        description.textContent = achievement.description;

        const date = document.createElement("span");
        date.className = "achievement-history-date";

        date.textContent = achievement.unlockedAt
            ? `Unlocked ${new Date(
                achievement.unlockedAt
              ).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric"
              })}`
            : "Previously unlocked";

        content.append(name, description, date);
        card.append(icon, content);

        container.appendChild(card);
    });
}
renderAchievements();
renderAchievementHistory();

const historyButton = document.getElementById("history-btn");
const returnBtn = document.getElementById("close-history");
function showHistory() {
    document.getElementById("achievement-history-overlay");
    document.getElementById("achievement-history-overlay").classList.remove("hidden");
}

function closeShowHistory() {
    document.getElementById("achievement-history-overlay").classList.add("hidden");
}

/* =========================================================
   BACK BUTTON
========================================================= */
const backButton = document.getElementById("back-to-index");
const indexButtonBtm = document.getElementById("back-to-index-bottom");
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

historyButton.addEventListener(
    "click", showHistory
);

returnBtn.addEventListener(
    "click", closeShowHistory
);