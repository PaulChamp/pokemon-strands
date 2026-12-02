//ACHIEVEMENT TESTING CODES:
//For testing the history, you can use your browser's Console to inspect the saved data:
//getNotifiedAchievements();

//showAchievementNotification({
//    name: "Poké Ball Test",
//    description: "Achievement notifications are working!"
//});


const puzzleAchievements = [
    {
        id: "starter-puzzle",
        name: "Starter Puzzle",
        description: "Complete your first puzzle.",
        target: 1,
        progress: stats => stats.completedPuzzles
    },
    {
        id: "ten-puzzles",
        name: "Youngster",
        description: "Complete 10 puzzles.",
        target: 10,
        progress: stats => stats.completedPuzzles
    },
    {
        id: "twenty-puzzles",
        name: "Bug Catcher",
        description: "Complete 20 puzzles.",
        target: 20,
        progress: stats => stats.completedPuzzles
    },
    {
        id: "fifty-puzzles",
        name: "Ace Trainer",
        description: "Complete 50 puzzles.",
        target: 50,
        progress: stats => stats.completedPuzzles
    },
    {
        id: "onehundred-puzzles",
        name: "Veteran",
        description: "Complete 100 puzzles.",
        target: 100,
        progress: stats => stats.completedPuzzles
    },
        {
        id: "onehundredfifty-puzzles",
        name: "Gym Leader",
        description: "Complete 150 puzzles.",
        target: 150,
        progress: stats => stats.completedPuzzles
    },
        {
        id: "twohundred-puzzles",
        name: "Elite Four Member",
        description: "Complete 200 puzzles.",
        target: 200,
        progress: stats => stats.completedPuzzles
    },
    {
        id: "threehundred-puzzles",
        name: "Champion",
        description: "Complete 300 puzzles.",
        target: 300,
        progress: stats => stats.completedPuzzles
    },
    
];

const pokedexAchievements = [
    {
        id: "one-pokemon",
        name: "First Partner",
        description: "Discover Your 1st Pokemon.",
        target: 1,
        progress: stats => stats.discoveredPokemon
    },

    {
        id: "50-pokemon",
        name: "Pokedex 5%",
        description: "Discover 50 different Pokemon.",
        target: 50,
        progress: stats => stats.discoveredPokemon
    },
    {
        id: "100-pokemon",
        name: "Pokedex 10%",
        description: "Discover 100 different Pokemon.",
        target: 100,
        progress: stats => stats.discoveredPokemon
    },
    {
        id: "250-pokemon",
        name: "Pokedex 25%",
        description: "Discover 250 different Pokemon.",
        target: 250,
        progress: stats => stats.discoveredPokemon
    },
    {
        id: "500-pokemon",
        name: "Pokedex 50%",
        description: "Discover 500 different Pokemon.",
        target: 500,
        progress: stats => stats.discoveredPokemon
    },
        {
        id: "750-pokemon",
        name: "Pokedex 75%",
        description: "Discover 750 different Pokemon.",
        target: 750,
        progress: stats => stats.discoveredPokemon
    },
            {
        id: "1025-pokemon",
        name: "Pokemon Professor",
        description: "Discover EVERY Pokemon.",
        target: 1025,
        progress: stats => stats.discoveredPokemon
    }
];

const pokemonAchievements = [
    {
        id: "each-starter",
        name: "I choose you! And you... and you...",
        description: "Catch a starter from each region.",
        target: 9,
        progress: stats =>
            countStarterRegions(stats.discoveredData)
    },
    {
        id: "each-legendary",
        name: "Legend...wait for it...DARY!",
        description: "Discover a Legendary Pokémon from each region.",
        target: 9,
        progress: stats =>
            countLegendaryRegions(stats.discoveredData)
    },
    {
        id: "all-fossils",
        name: "Jurassic Park",
        description: "Revive all 25 Fossil Pokemon.",
        target: 25,
        progress: stats =>
            countPokemonFromList(
                stats.discoveredData,
                fossilPokemon
            )
    },
    {
        id: "all-mythicals",
        name: "Myth Buster",
        description: "Discover all 23 Mythical Pokemon.",
        target: 23,
        progress: stats =>
            countPokemonFromList(
                stats.discoveredData,
                mythicalPokemon
            )
    },
    {
        id: "all-paradox",
        name: "A Paradox in Time",
        description: "Discover all 22 Paradox Pokemon.",
        target: 22,
        progress: stats =>
            countPokemonFromList(
                stats.discoveredData,
                paradoxPokemon
            )
    }
];

    // Add more here later


/* ==========================================
   PUZZLE DIFFICULTY ACHIEVEMENTS
========================================== */

// Get saved completed puzzle IDs
function getCompletedPuzzleIds() {

    let savedProgress = {};

    try {
        savedProgress = JSON.parse(
            localStorage.getItem(
                "pokemonStrandsPuzzleProgressV1"
            ) || "{}"
        );
    } catch (error) {
        console.error("Could not read puzzle progress:", error);
    }

    return new Set(
        Object.entries(savedProgress)
            .filter(([id, progress]) => progress?.completed)
            .map(([id]) => Number(id))
    );
}

// Get every puzzle with a specific difficulty
function getPuzzlesByDifficulty(difficulty) {

    return puzzles.filter(
        puzzle =>
            puzzle.difficulty?.toLowerCase() ===
            difficulty.toLowerCase()
    );
}

// Count completed puzzles of that difficulty
function countCompletedDifficulty(difficulty) {

    const completedIds = getCompletedPuzzleIds();

    return getPuzzlesByDifficulty(difficulty)
        .filter(puzzle => completedIds.has(puzzle.id))
        .length;
}

// New achievements
const difficultyAchievements = [
    {
        id: "all-easy-puzzles",
        name: "Easy Master",
        description: "Complete every Easy puzzle.",
        target: getPuzzlesByDifficulty("Easy").length,
        progress: stats => countCompletedDifficulty("Easy")
    },
    {
        id: "all-medium-puzzles",
        name: "Medium Master",
        description: "Complete every Medium puzzle.",
        target: getPuzzlesByDifficulty("Medium").length,
        progress: stats => countCompletedDifficulty("Medium")
    },
    {
        id: "all-hard-puzzles",
        name: "Hard Master",
        description: "Complete every Hard puzzle.",
        target: getPuzzlesByDifficulty("Hard").length,
        progress: stats => countCompletedDifficulty("Hard")
    }
];

// Add to your existing achievements
puzzleAchievements.push(...difficultyAchievements);


/* ==========================================
   REGIONAL POKEDEX ACHIEVEMENTS
========================================== */

const regionalPokedexRanges = [
    { region: "Kanto", start: 1, end: 151 },
    { region: "Johto", start: 152, end: 251 },
    { region: "Hoenn", start: 252, end: 386 },
    { region: "Sinnoh", start: 387, end: 493 },
    { region: "Unova", start: 494, end: 649 },
    { region: "Kalos", start: 650, end: 721 },
    { region: "Alola", start: 722, end: 809 },
    { region: "Galar", start: 810, end: 905 },
    { region: "Paldea", start: 906, end: 1025 }
];


function countDiscoveredInRange(stats, start, end) {

    const discovered = getDiscoveredPokemonIds(
        stats.discoveredData
    );

    let count = 0;

    for (let id = start; id <= end; id++) {

        if (discovered.has(id)) {
            count++;
        }

    }

    return count;
}


const regionalPokedexAchievements =
    regionalPokedexRanges.map(region => ({

        id: `${region.region.toLowerCase()}-pokedex-master`,

        name: `${region.region} Pokedex Completed`,

        description:
            `Discover every Pokemon introduced in ${region.region}.`,

        target: region.end - region.start + 1,

        progress: stats =>
            countDiscoveredInRange(
                stats,
                region.start,
                region.end
            )
    }));

// Add all 9 regional achievements
pokedexAchievements.push(...regionalPokedexAchievements);

/* =========================================================
   POKEMON SPECIFIC ACHIEVEMENTS
========================================================= */
function hasStarterFromEveryRegion(discoveredPokemon) {

    const discoveredNames = Object.values(
        discoveredPokemon
    ).map(pokemon =>
        (pokemon.name || pokemon.displayName)
            .toLowerCase()
    );


    return Object.values(startersByRegion).every(
        regionStarters => {

            return regionStarters.some(
                starter =>
                    discoveredNames.includes(starter)
            );

        }
    );
}
function countStarterRegions(discoveredPokemon) {

    const discoveredNames = new Set(
        Object.values(discoveredPokemon)
            .map(pokemon =>
                (pokemon?.name || pokemon?.displayName || "")
                    .toLowerCase()
            )
    );

    return Object.values(startersByRegion).filter(
        regionStarters =>
            regionStarters.some(starter =>
                discoveredNames.has(starter)
            )
    ).length;
}
// one starter from each region
const startersByRegion = {
    Kanto: [
        "bulbasaur",
        "charmander",
        "squirtle"
    ],

    Johto: [
        "chikorita",
        "cyndaquil",
        "totodile"
    ],

    Hoenn: [
        "treecko",
        "torchic",
        "mudkip"
    ],

    Sinnoh: [
        "turtwig",
        "chimchar",
        "piplup"
    ],

    Unova: [
        "snivy",
        "tepig",
        "oshawott"
    ],

    Kalos: [
        "chespin",
        "fennekin",
        "froakie"
    ],

    Alola: [
        "rowlet",
        "litten",
        "popplio"
    ],

    Galar: [
        "grookey",
        "scorbunny",
        "sobble"
    ],

    Paldea: [
        "sprigatito",
        "fuecoco",
        "quaxly"
    ]
};

// At least one Legendary from each region
const legendaryByRegion = {
    Kanto: [144, 145, 146, 150],
    Johto: [243, 244, 245, 249, 250],
    Hoenn: [377, 378, 379, 380, 381, 382, 383, 384],
    Sinnoh: [480, 481, 482, 483, 484, 485, 486, 487, 488],
    Unova: [638, 639, 640, 641, 642, 643, 644, 645, 646],
    Kalos: [716, 717, 718],
    Alola: [772, 773, 785, 786, 787, 788, 789, 790, 791, 792, 800],
    Galar: [888, 889, 890, 891, 892, 894, 895, 896, 897, 898, 905],
    Paldea: [1001, 1002, 1003, 1004, 1007, 1008, 1014, 1015, 1016, 1017, 1024]
};

// All 25 Fossil Pokémon
const fossilPokemon = [
    138, 139, 140, 141, 142,
    345, 346, 347, 348,
    408, 409, 410, 411,
    564, 565, 566, 567,
    696, 697, 698, 699,
    880, 881, 882, 883
];

// All 23 Mythical Pokémon
const mythicalPokemon = [
    151, 251, 385, 386,
    489, 490, 491, 492, 493,
    494, 647, 648, 649,
    719, 720, 721,
    801, 802, 807, 808, 809,
    893, 1025
];

// All 22 Paradox Pokémon, including Koraidon and Miraidon
const paradoxPokemon = [
    984, 985, 986, 987, 988, 989, 990,
    991, 992, 993, 994, 995,
    1005, 1006, 1009, 1010,
    1020, 1021, 1022, 1023,
    1007, 1008
];
// All 11 Ultra Beast species
const ultraBeastIds = [
    793, // Nihilego
    794, // Buzzwole
    795, // Pheromosa
    796, // Xurkitree
    797, // Celesteela
    798, // Kartana
    799, // Guzzlord
    803, // Poipole
    804, // Naganadel
    805, // Stakataka
    806  // Blacephalon
];
// All 10 traditional pseudo-legendaries
const pseudoLegendaryIds = [
    149, // Dragonite
    248, // Tyranitar
    373, // Salamence
    376, // Metagross
    445, // Garchomp
    635, // Hydreigon
    706, // Goodra
    784, // Kommo-o
    887, // Dragapult
    998  // Baxcalibur
];
// Convert discovered Pokémon into a Set of National Dex IDs
function getDiscoveredPokemonIds(discoveredData) {

    const discoveredIds = new Set();

    Object.entries(discoveredData).forEach(([key, pokemon]) => {

        const id = Number(pokemon?.id ?? key);

        if (Number.isInteger(id) && id > 0) {
            discoveredIds.add(id);
        }
    });

    return discoveredIds;
}

// Count how many Pokémon from a specific list are discovered
function countPokemonFromList(discoveredData, pokemonList) {

    const discoveredIds = getDiscoveredPokemonIds(discoveredData);

    return pokemonList.filter(id =>
        discoveredIds.has(id)
    ).length;
}

// Count regions with at least one discovered Legendary
function countLegendaryRegions(discoveredData) {

    const discoveredIds = getDiscoveredPokemonIds(discoveredData);

    return Object.values(legendaryByRegion).filter(regionPokemon => {

        return regionPokemon.some(id =>
            discoveredIds.has(id)
        );

    }).length;
}


const specialCollectionAchievements = [
    {
        id: "all-ultra-beasts",
        name: "Interdimensional",
        description: "Discover all 11 Ultra Beasts.",
        target: ultraBeastIds.length,

        progress: stats =>
            countPokemonFromList(
                stats.discoveredData,
                ultraBeastIds
            )
    },
    {
        id: "all-pseudo-legendaries",
        name: "The 600 Club",
        description: "Discover all 10 pseudo legendary Pokemon.",
        target: pseudoLegendaryIds.length,

        progress: stats =>
            countPokemonFromList(
                stats.discoveredData,
                pseudoLegendaryIds
            )
    }
];

// Add to your existing Pokemon achievements
pokemonAchievements.push(...specialCollectionAchievements);
