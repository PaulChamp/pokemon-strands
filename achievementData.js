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
    }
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