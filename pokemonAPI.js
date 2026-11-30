let pokemonWordBank = []; 
let pokemonApiNameMap = {};
let hintWordBank = new Set();
let hintWordCategories = {};
let hintWordBankLoadPromise = null;

const HINT_WORD_BANK_CACHE_KEY = "pokemonHintWordBankV2";
const POKEMON_DATA_CACHE_KEY = "pokemonDataCacheV1";
const DISCOVERED_POKEMON_KEY = "discoveredPokemonV1";

/*
    Converts API/display names into the same format used
    by the letter board.

    Examples:
    "mr-mime"       -> "MRMIME"
    "ho-oh"         -> "HOOH"
    "Team Rocket"   -> "TEAMROCKET"
*/
function normalizePokemonWord(word) {
    return String(word || "")
        .toUpperCase()
        .replace(/[^A-Z]/g, "");
}

function addHintWord(rawWord, category) {
    const word = normalizePokemonWord(rawWord);

    if (!word || word.length < 2) {
        return;
    }

    hintWordBank.add(word);

    if (!hintWordCategories[word]) {
        hintWordCategories[word] = [];
    }

    if (!hintWordCategories[word].includes(category)) {
        hintWordCategories[word].push(category);
    }
}

/*
    Categories PokéAPI does not expose as simple name lists.
    These are kept locally so they work even if the API is down.
*/
const CURATED_HINT_WORDS = {
    "Important NPC": [
        "Red", "Blue", "Green", "Yellow", "Oak", "Daisy", "Bill", "Fuji",
        "Brock", "Misty", "Surge", "Erika", "Koga", "Sabrina", "Blaine", "Giovanni",
        "Lorelei", "Bruno", "Agatha", "Lance",
        "Elm", "Ethan", "Lyra", "Silver", "Falkner", "Bugsy", "Whitney", "Morty",
        "Chuck", "Jasmine", "Pryce", "Clair", "Will", "Karen",
        "Birch", "Brendan", "May", "Wally", "Roxanne", "Brawly", "Wattson", "Flannery",
        "Norman", "Winona", "Tate", "Liza", "Wallace", "Steven",
        "Rowan", "Lucas", "Dawn", "Barry", "Roark", "Gardenia", "Maylene", "Crasher Wake",
        "Fantina", "Byron", "Candice", "Volkner", "Cynthia", "Looker",
        "Juniper", "Hilbert", "Hilda", "Cheren", "Bianca", "N", "Ghetsis", "Alder", "Iris",
        "Cilan", "Chili", "Cress", "Lenora", "Burgh", "Elesa", "Clay", "Skyla", "Brycen", "Drayden",
        "Sycamore", "Calem", "Serena", "Shauna", "Tierno", "Trevor", "Diantha", "Korrina",
        "Viola", "Grant", "Ramos", "Clemont", "Valerie", "Olympia", "Wulfric", "Lysandre",
        "Kukui", "Hau", "Lillie", "Gladion", "Lusamine", "Guzma", "Ilima", "Lana", "Kiawe",
        "Mallow", "Sophocles", "Acerola", "Mina", "Hala", "Olivia", "Nanu", "Hapu",
        "Magnolia", "Sonia", "Hop", "Leon", "Marnie", "Bede", "Milo", "Nessa", "Kabu",
        "Bea", "Allister", "Opal", "Gordie", "Melony", "Piers", "Raihan", "Rose", "Oleana",
        "Sada", "Turo", "Nemona", "Arven", "Penny", "Clavell", "Jacq", "Dendra", "Miriam",
        "Katy", "Brassius", "Iono", "Kofu", "Larry", "Ryme", "Tulip", "Grusha", "Geeta", "Hassel",
        "Rika", "Poppy", "Atticus", "Giacomo", "Mela", "Ortega", "Eri"
    ],

    "Trainer class": [
        "Ace Trainer", "Aroma Lady", "Artist", "Backpacker", "Beauty", "Biker", "Bird Keeper",
        "Black Belt", "Bug Catcher", "Burglar", "Camper", "Channeler", "Collector", "Cooltrainer",
        "Cowgirl", "Cyclist", "Dancer", "Dragon Tamer", "Engineer", "Fisherman", "Gentleman",
        "Guitarist", "Hex Maniac", "Hiker", "Idol", "Juggler", "Kindler", "Lass", "Ninja Boy",
        "Parasol Lady", "Picnicker", "Pokefan", "Pokemon Breeder", "Pokemon Ranger", "Pokemon Trainer",
        "Psychic", "Rich Boy", "Rocker", "Ruin Maniac", "Sailor", "School Kid", "Scientist",
        "Skier", "Swimmer", "Tamer", "Twins", "Veteran", "Waiter", "Waitress", "Youngster",
        "Team Rocket Grunt", "Team Magma Grunt", "Team Aqua Grunt", "Galactic Grunt", "Plasma Grunt",
        "Flare Grunt", "Skull Grunt", "Aether Employee", "Macro Cosmos", "Team Star Grunt"
    ],

    "Evil organization": [
        "Team Rocket", "Team Magma", "Team Aqua", "Team Galactic", "Team Plasma", "Neo Team Plasma",
        "Team Flare", "Team Skull", "Aether Foundation", "Macro Cosmos", "Team Yell", "Team Star",
        "Cipher", "Team Snagem", "Go Rock Squad", "Phobos Battalion"
    ]
};

function seedCuratedHintWords() {
    Object.entries(CURATED_HINT_WORDS).forEach(([category, words]) => {
        words.forEach(word => addHintWord(word, category));
    });
}

async function fetchNamedResource(endpoint) {
    const response = await fetch(
        `https://pokeapi.co/api/v2/${endpoint}?limit=10000`
    );

    if (!response.ok) {
        throw new Error(`PokéAPI ${endpoint} error: ${response.status}`);
    }

    const data = await response.json();
    return data.results || [];
}

function restoreHintBankFromCache(cached) {
    hintWordBank = new Set(cached.words || []);
    hintWordCategories = cached.categories || {};
    pokemonWordBank = cached.pokemonWords || [];
    pokemonApiNameMap = cached.pokemonApiNameMap || {};
}

function saveHintBankToCache() {
    localStorage.setItem(
        HINT_WORD_BANK_CACHE_KEY,
        JSON.stringify({
            words: [...hintWordBank],
            categories: hintWordCategories,
            pokemonWords: pokemonWordBank,
            pokemonApiNameMap
        })
    );
}

/*
    Builds the large bonus-word bank used for hint progress.
    The first load makes several small list requests, then the
    entire result is cached in localStorage for future refreshes.
*/
async function loadHintWordBank() {
    if (hintWordBankLoadPromise) {
        return hintWordBankLoadPromise;
    }

    hintWordBankLoadPromise = (async () => {
        seedCuratedHintWords();

        const cached = localStorage.getItem(HINT_WORD_BANK_CACHE_KEY);

        if (cached) {
            try {
                restoreHintBankFromCache(JSON.parse(cached));
                console.log(`Loaded ${hintWordBank.size} hint words from cache.`);
                return hintWordBank;
            } catch (error) {
                console.warn("Hint-word cache was invalid; rebuilding it.", error);
            }
        }

        const resourceJobs = [
            ["pokemon-species", "Pokémon"],
            ["berry", "Berry"],
            ["item", "Item"],
            ["move", "Move"],
            ["nature", "Nature"],
            ["egg-group", "Egg group"],
            ["type", "Type"],
            ["stat", "Stat"],
            ["location", "City/Town"]
        ];

        const results = await Promise.allSettled(
            resourceJobs.map(async ([endpoint, category]) => {
                const entries = await fetchNamedResource(endpoint);
                return { endpoint, category, entries };
            })
        );

        for (const result of results) {
            if (result.status !== "fulfilled") {
                console.warn("Could not load one hint-word category:", result.reason);
                continue;
            }

            const { endpoint, category, entries } = result.value;

            for (const entry of entries) {
                const normalized = normalizePokemonWord(entry.name);

                if (endpoint === "location") {
                    const locationName = entry.name.toLowerCase();
                    const isSettlement =
                        locationName.includes("city") ||
                        locationName.includes("town") ||
                        locationName.includes("village");

                    if (!isSettlement) {
                        continue;
                    }
                }

                addHintWord(entry.name, category);

                if (endpoint === "berry") {
                    addHintWord(`${entry.name} berry`, category);
                }

                if (endpoint === "pokemon-species") {
                    pokemonWordBank.push(normalized);
                    pokemonApiNameMap[normalized] = entry.name;
                }
            }
        }

        pokemonWordBank = [...new Set(pokemonWordBank)];
        saveHintBankToCache();

        console.log(`Built and cached ${hintWordBank.size} hint words.`);
        return hintWordBank;
    })();

    return hintWordBankLoadPromise;
}

/* Backward-compatible name used by older script versions. */
async function loadPokemonWordBank() {
    await loadHintWordBank();
    return pokemonWordBank;
}

/*
  Checks if a word exists in the local English dictionary.
*/
function isNormalEnglishWord(word) {
    return englishWordBank.has(
        word.toUpperCase()
    );
}

/*
    Returns the category that make this word eligible.
    Empty array = word does not count.
*/
async function getHintWordCategories(word) {
    const normalized = normalizePokemonWord(word);

    await loadHintWordBank();

    //check the pokemon word bank first
    if (hintWordBank.has(normalized)) {
        return (
            hintWordCategories[normalized] || ["Pokemon Term"]);
        }

    //Then check english bank, 4 letters +
    if (normalized.length >= 4 && isNormalEnglishWord(normalized))

    {
        return ["English Word"];
    }

    return [];
}

function getPokemonDataCache() {
    try {
        return JSON.parse(localStorage.getItem(POKEMON_DATA_CACHE_KEY)) || {};
    } catch {
        return {};
    }
}

function getDiscoveredPokemon() {
    try {
        return JSON.parse(localStorage.getItem(DISCOVERED_POKEMON_KEY)) || {};
    } catch {
        return {};
    }
}

async function getPokemonData(name) {

    const normalizedName =
        normalizePokemonWord(name);

    const cache =
        getPokemonDataCache();


    /*
        1. Check localStorage first.

        This prevents us from repeatedly
        requesting the same Pokémon.
    */

    if (cache[normalizedName]) {
        return cache[normalizedName];
    }


    /*
        Make sure our species-name map exists.
    */

    await loadHintWordBank();


    const speciesName =
        pokemonApiNameMap[normalizedName] ||
        String(name).toLowerCase();


    try {

        /*
            2. Look up the SPECIES first.

            This gives us the real National
            Pokédex number and its varieties.
        */

        const speciesResponse =
            await fetch(
                `https://pokeapi.co/api/v2/pokemon-species/${speciesName}`
            );


        if (!speciesResponse.ok) {

            throw new Error(
                `Could not find species ${name}`
            );

        }


        const speciesData =
            await speciesResponse.json();


        /*
            3. Find the default variety.

            For normal Pokémon this is just
            the normal Pokémon.

            For Pokémon with multiple forms,
            this gives us the default form.
        */

        const defaultVariety =
            speciesData.varieties.find(
                variety =>
                    variety.is_default
            );


        if (!defaultVariety) {

            throw new Error(
                `No default form found for ${name}`
            );

        }


        /*
            4. Load the actual Pokémon/form.

            This resource contains:
            - types
            - sprites
            - form information
        */

        const pokemonResponse =
            await fetch(
                defaultVariety.pokemon.url
            );


        if (!pokemonResponse.ok) {

            throw new Error(
                `Could not load default form for ${name}`
            );

        }


        const data =
            await pokemonResponse.json();


        /*
            5. Sort its types.

            Slot 1 becomes the primary type.
        */

        const types =
            [...data.types]

                .sort(
                    (a, b) =>
                        a.slot - b.slot
                )

                .map(
                    entry =>
                        entry.type.name
                );


        /*
            6. Build the object used by
            script.js and the Pokédex.
        */

        const pokemonData = {

            /*
                IMPORTANT:

                Use speciesData.id instead of
                data.id.

                This guarantees we store the
                National Pokédex number rather
                than a form-specific ID.
            */

            id:
                speciesData.id,

            name:
                normalizedName,

            /*
                Use the species name for display.

                SHAYMIN stays "Shaymin"
                instead of something such as
                "Shaymin Land".
            */

            displayName:
                speciesData.name

                    .split("-")

                    .map(
                        part =>
                            part
                                .charAt(0)
                                .toUpperCase()
                            +
                            part.slice(1)
                    )

                    .join(" "),

            primaryType:
                types[0] || null,
            secondaryType: types[0] || null,
            types,

            sprite:

                data.sprites
                    .other
                    ?.["official-artwork"]
                    ?.front_default

                ||

                data.sprites
                    .front_default

                ||

                null

        };


        /*
            7. Cache the completed result.
        */

        cache[normalizedName] =
            pokemonData;


        localStorage.setItem(
            POKEMON_DATA_CACHE_KEY,
            JSON.stringify(cache)
        );
        checkAchievementNotifications();

        return pokemonData;

    }

    catch (error) {

        console.error(
            `Could not get Pokemon data for ${name}:`,
            error
        );

        return null;

    }

}

async function getPokemonPrimaryType(name) {
    const data = await getPokemonData(name);
    return data?.primaryType || null;
}

async function getPokemonSecondaryType(name) {
    const data = await getPokemonData(name);
    return data?.secondaryType || null;
}

async function discoverPokemon(name) {
    const normalizedName = normalizePokemonWord(name);
    const discovered = getDiscoveredPokemon();

    if (discovered[normalizedName]) {
        return discovered[normalizedName];
    }

    const data = await getPokemonData(name);
    if (!data || data.id < 1 || data.id > 1025) {
        return null;
    }

    discovered[normalizedName] = data;
    localStorage.setItem(DISCOVERED_POKEMON_KEY, JSON.stringify(discovered));
    return data;
}

//POKEDEX INFO DATA//

const pokedexRequestCache = new Map();

function fetchPokedexJson(url) {
    if (!pokedexRequestCache.has(url)) {
        const request = fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`PokéAPI returned ${response.status} for ${url}`);
                }

                return response.json();
            })
            .catch(error => {
                pokedexRequestCache.delete(url);
                throw error;
            });

        pokedexRequestCache.set(url, request);
    }

    return pokedexRequestCache.get(url);
}

async function appendPokedexDetails(popup, pokemonId) {
    const details = document.createElement("div");
    const status = document.createElement("p");
    status.textContent = "Loading Pokémon details…";
    details.appendChild(status);
    popup.appendChild(details);

    let data;

    try {
        data = await fetchPokedexJson(
            `https://pokeapi.co/api/v2/pokemon/${pokemonId}/`
        );
    } catch (error) {
        status.textContent = "Could not load Pokémon details.";
        console.error(error);
        return;
    }

    details.innerHTML = `
        <section class="pokedex-measurements">
        <p class="pokedex-height"></p>
        <p class="pokedex-weight"></p></section>
        
        <section class="pokedex-stat-section">
        <h3>Base Stats</h3>
        <table class="pokedex-stats"></table> 
        <p class="pokedex-bst">BST: <strong class="pokedex-bst-value"></strong>
        </p></section>

<section class="pokedex-abilities">
    <h3>Abilities</h3>
    <div class="pokedex-ability-row">
        <p class="pokedex-ability"></p>
        <p class="pokedex-ability-two"></p>
        <p class="pokedex-ability-three"></p>
    </div>
</section>

            <h3>Pokedex Entry</h3>
            <p class="pokedex-entries"></p>

    `;

    details.querySelector(".pokedex-height").textContent = `Height: ${data.height / 10} m`;
    details.querySelector(".pokedex-weight").textContent = `Weight: ${data.weight / 10} kg`;
    const formatName = name => name
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const statLabels = {
    hp: "HP",
    attack: "Atk",
    defense: "Def",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed"
};

const statsList = details.querySelector(".pokedex-stats");
const barScale = 255;
let baseStatTotal = 0;

for (const { stat, base_stat: value } of data.stats) {
    baseStatTotal += value;

    const row = document.createElement("li");
    row.className = "pokedex-stat-row";
    row.innerHTML = `
        <abbr class="pokedex-stat-label"></abbr>
        <span class="pokedex-stat-track" aria-hidden="true">
            <span class="pokedex-stat-fill"></span>
        </span>
        <span class="pokedex-stat-value"></span>
    `;

    const label = row.querySelector(".pokedex-stat-label");
    label.textContent = statLabels[stat.name];
    label.title = stat.name === "hp" ? "HP" : formatName(stat.name);

    const fill = row.querySelector(".pokedex-stat-fill");
    fill.style.width = `${Math.min(value / barScale, 1) * 100}%`;
    fill.dataset.band = value < 40 ? "verylow" : value < 69 ? "low" : value < 99 ? "mediumlow" : 
    value < 101 ? "medium" : value < 129 ? "mediumhigh" : 
    value < 149 ? "high" : "ultra"

    row.querySelector(".pokedex-stat-value").textContent = value;
    statsList.appendChild(row);
}

details.querySelector(".pokedex-bst-value").textContent = baseStatTotal;

    const sprite = popup.querySelector(".pokedex-info-sprite");
const statsSection = details.querySelector(".pokedex-stat-section");

if (sprite) {
    const row = document.createElement("div");
    row.classList.add("pokedex-sprite-stats");

    sprite.before(row);
    row.append(sprite, statsSection);
}

const abilitySlots = details.querySelectorAll(".pokedex-ability-row > p");

abilitySlots.forEach((slot, index) => {
    const entry = data.abilities[index];

    if (!entry) {
        slot.remove();
        return;
    }

    const name = formatName(entry.ability.name);
    slot.textContent = entry.is_hidden ? `${name} (Hidden)` : name;
});

function fillList(list, items) {
    list.replaceChildren();

    for (const text of items) {
        const item = document.createElement("div");
        item.textContent = text;
        list.appendChild(item);
    }
}

const entriesList = details.querySelector(".pokedex-entries");
fillList(entriesList, ["Loading Pokedex entries…"]);

try {
    const species = await fetchPokedexJson(data.species.url);
    const englishEntries = species.flavor_text_entries.filter(
        entry => entry.language.name === "en"
    );

    const entry =
        englishEntries.find(entry => entry.version.name === "scarlet") ??
        englishEntries.find(entry => entry.version.name === "sword") ??
        englishEntries.find(entry => entry.version.name === "x");

    if (entry) {
        const text = entry.flavor_text.replace(/\s+/g, " ").trim();
        fillList(entriesList, [`"${text}"`]);
    } else {
        fillList(entriesList, ["No Pokedex entry available."]);
    }
} catch (error) {
    fillList(entriesList, ["Could not load the Pokédex entry."]);
    console.error(error);
}
}