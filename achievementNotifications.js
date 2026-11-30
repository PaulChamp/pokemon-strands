
const ACHIEVEMENT_NOTIFICATION_KEY =
    "pokemonStrandsUnlockedAchievementsV1";

const ACHIEVEMENT_PUZZLE_PROGRESS_KEY =
    "pokemonStrandsPuzzleProgressV1";

const ACHIEVEMENT_POKEDEX_KEY =
    "discoveredPokemonV1";

// Stores achievement IDs that have already triggered a notification.
function getNotifiedAchievements() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(ACHIEVEMENT_NOTIFICATION_KEY)
        );

        if (Array.isArray(saved)) {
            // Convert old ID-only records to the new format.
            return Object.fromEntries(
                saved.map(id => [
                    id,
                    { unlockedAt: null }
                ])
            );
        }

        return saved && typeof saved === "object"
            ? saved
            : {};

    } catch (error) {
        console.error("Could not load achievement history:", error);
        return {};
    }
}

// Display a notification in the corner.
function showAchievementNotification(achievement) {
    let container = document.getElementById(
        "achievement-notifications"
    );

    if (!container) {
        container = document.createElement("div");
        container.id = "achievement-notifications";
        document.body.appendChild(container);
    }

    const notification = document.createElement("div");
    notification.className = "achievement-notification";

const icon = document.createElement("div");
icon.className = "achievement-notification-icon";

const pokeball = document.createElement("img");
pokeball.src = "./pokeball.png";
pokeball.alt = "Poke Ball";

icon.appendChild(pokeball);

    const content = document.createElement("div");
    content.className = "achievement-notification-content";

    const heading = document.createElement("strong");
    heading.textContent = "ACHIEVEMENT UNLOCKED!";

    const name = document.createElement("h3");
    name.textContent = achievement.name;

    const description = document.createElement("p");
    description.textContent = achievement.description;

    content.append(heading, name, description);

    const closeButton = document.createElement("button");
    closeButton.className = "achievement-notification-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Dismiss notification");

    notification.append(icon, content, closeButton);
    container.appendChild(notification);

    let timeout;

    function dismiss() {
        clearTimeout(timeout);

        notification.classList.add("notification-hide");

        setTimeout(() => notification.remove(), 350);
    }

    closeButton.addEventListener("click", dismiss);

    // Automatically disappear after 5 seconds.
    timeout = setTimeout(dismiss, 5000);
}

// Read the latest saved game statistics.
function getNotificationStats() {
    let puzzleProgress = {};
    let discoveredData = {};

    try {
        puzzleProgress = JSON.parse(
            localStorage.getItem(ACHIEVEMENT_PUZZLE_PROGRESS_KEY)
        ) || {};
    } catch (error) {
        console.error("Could not read puzzle progress:", error);
    }

    try {
        discoveredData = JSON.parse(
            localStorage.getItem(ACHIEVEMENT_POKEDEX_KEY)
        ) || {};
    } catch (error) {
        console.error("Could not read Pokédex:", error);
    }

    return {
        completedPuzzles: Object.values(puzzleProgress)
            .filter(progress => progress?.completed === true).length,

        discoveredPokemon: Object.keys(discoveredData).length,
        discoveredData
    };
}

// Check all categories for newly completed achievements.
function checkAchievementNotifications() {
    const stats = getNotificationStats();

    const achievements = [
        ...puzzleAchievements,
        ...pokedexAchievements,
        ...pokemonAchievements
    ];

    const history = getNotifiedAchievements();
    const newlyUnlocked = [];

    achievements.forEach(achievement => {
        let unlocked = false;

        if (
            typeof achievement.progress === "function" &&
            Number.isFinite(achievement.target)
        ) {
            unlocked =
                achievement.progress(stats) >= achievement.target;

        } else if (typeof achievement.requirement === "function") {
            unlocked = achievement.requirement(stats);
        }

        if (unlocked && !Object.hasOwn(history, achievement.id)) {
            history[achievement.id] = {
                unlockedAt: new Date().toISOString()
            };

            newlyUnlocked.push(achievement);
        }
    });

    localStorage.setItem(
        ACHIEVEMENT_NOTIFICATION_KEY,
        JSON.stringify(history)
    );

    newlyUnlocked.forEach(showAchievementNotification);
}

function initializeAchievementNotifications() {
    if (localStorage.getItem(ACHIEVEMENT_NOTIFICATION_KEY) !== null) {
        return;
    }

    const stats = getNotificationStats();

    const achievements = [
        ...puzzleAchievements,
        ...pokedexAchievements,
        ...pokemonAchievements
    ];

    const history = {};

    achievements.forEach(achievement => {
        let unlocked = false;

        if (
            typeof achievement.progress === "function" &&
            Number.isFinite(achievement.target)
        ) {
            unlocked =
                achievement.progress(stats) >= achievement.target;

        } else if (typeof achievement.requirement === "function") {
            unlocked = achievement.requirement(stats);
        }

        if (unlocked) {
            history[achievement.id] = {
                unlockedAt: null
            };
        }
    });

    localStorage.setItem(
        ACHIEVEMENT_NOTIFICATION_KEY,
        JSON.stringify(history)
    );
}
initializeAchievementNotifications(); 