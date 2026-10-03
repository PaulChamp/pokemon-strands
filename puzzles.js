const puzzles = [
    {
        id: 1,

        theme: "Just Once!",
        difficulty: "Easy",
        spangram: "MONOTYPE",

        words: [
            "MEOWTH",
            "CHIMCHAR",
            "FALINKS",
            "CINDERACE",
            "DITTO",
            "ARBOK"
        ],

        grid: [
            ["M", "E", "A", "R", "E", "D"],
            ["O", "W", "T", "B", "P", "I"],
            ["C", "H", "K", "O", "Y", "T"],
            ["I", "E", "R", "T", "R", "T"],
            ["N", "D", "A", "O", "A", "O"],
            ["F", "A", "C", "N", "H", "C"],
            ["L", "K", "E", "O", "I", "M"],
            ["I", "N", "S", "M", "H", "C"]
        ]

    },

    {
        id: 2,

        theme: "Stay Grounded",
        difficulty: "Medium",
        spangram: "CANTLEARNFLY",

        words: [
            "NATU",
            "EMOLGA",
            "ARCHEN",
            "SCYTHER",
            "DODUO",
            "GYARADOS"
        ],

        grid: [
            ["C", "G", "Y", "A", "R", "A"],
            ["A", "N", "T", "A", "H", "R"],
            ["N", "U", "L", "D", "E", "C"],
            ["A", "T", "E", "O", "N", "G"],
            ["R", "H", "A", "S", "A", "L"],
            ["E", "T", "R", "N", "F", "O"],
            ["Y", "C", "O", "D", "L", "M"],
            ["S", "D", "U", "O", "Y", "E"]
        ]
    },

        {
        id: 3,

        theme: "Back Stronger",
        difficulty: "Hard",
        spangram: "TRADEEVOLUTION",

        words: [
            "ONIX",
            "CLAMPERL",
            "FEEBAS",
            "PHANTUMP",
            "SPRITZEE"
        ],

        grid: [
            ["R", "E", "M", "A", "E", "D"],
            ["X", "L", "P", "L", "E", "A"],
            ["I", "N", "C", "V", "R", "T"],
            ["O", "U", "L", "O", "S", "P"],
            ["F", "T", "R", "P", "U", "M"],
            ["E", "E", "I", "I", "T", "N"],
            ["A", "B", "O", "T", "A", "H"],
            ["S", "N", "Z", "E", "E", "P"]
        ]
    },
     {
        id: 4,

        theme: "I'm Not Done!",
        difficulty: "Easy",
        spangram: "CROSSGENERATION",

        words: [
            "TANGELA",
            "SEADRA",
            "CHANSEY",
            "GOLBAT",
            "PORYGON"
        ],

        grid: [
            ["A", "L", "E", "N", "O", "N"],
            ["O", "G", "G", "A", "I", "A"],
            ["L", "S", "E", "T", "T", "R"],
            ["B", "N", "Y", "A", "E", "D"],
            ["A", "T", "A", "R", "S", "A"],
            ["O", "S", "H", "E", "N", "O"],
            ["R", "S", "C", "N", "Y", "G"],
            ["C", "G", "E", "P", "O", "R"]
        ]
    },
        {
        id: 5,

        theme: "Whetstone?!",
        difficulty: "Easy",
        spangram: "WATERSTONEEVO",

        words: [
            "EEVEE",
            "LOMBRE",
            "PANPOUR",
            "POLIWHIRL",
            "SHELLDER"
        ],

        grid: [
            ["E", "O", "P", "E", "E", "V"],
            ["R", "V", "O", "L", "E", "E"],
            ["B", "E", "I", "I", "R", "L"],
            ["M", "E", "W", "H", "S", "E"],
            ["O", "N", "O", "T", "H", "L"],
            ["R", "L", "S", "E", "L", "D"],
            ["U", "P", "R", "T", "A", "E"],
            ["O", "N", "A", "P", "W", "R"]
        ]
    },
            
    {
        id: 6,

        theme: "Getting Hotter!",
        difficulty: "Easy",
        spangram: "FIRESTONEEVOS",

        words: [
            "CAPSAKID",
            "EEVEE",
            "GROWLITHE",
            "PANSEAR",
            "VULPIX"
        ],

        grid: [
            ["W", "R", "A", "E", "I", "F"],
            ["L", "O", "S", "N", "R", "E"],
            ["I", "R", "G", "A", "P", "S"],
            ["T", "E", "I", "K", "O", "T"],
            ["H", "E", "D", "A", "N", "E"],
            ["E", "P", "V", "S", "P", "E"],
            ["X", "I", "L", "E", "A", "V"],
            ["V", "U", "E", "C", "S", "O"]
        ]
    },
// FIX THIS PUZZLE. SPELLED EELEKTRIK
       {
       id: 7,

       theme: "Let The Sparks Fly!",
       difficulty: "Easy",
       spangram: "THUNDERSTONE",

       words: [
           "PIKACHU",
           "MAGNETON",
           "EEVEE",
           "ELEKTRIK",
           "NOSEPASS"
       ],

       grid: [
           ["N", "T", "H", "E", "E", "E"],
           ["S", "O", "U", "E", "V", "K"],
           ["S", "S", "N", "P", "U", "I"],
           ["A", "E", "D", "I", "H", "R"],
           ["P", "N", "E", "K", "C", "T"],
           ["E", "O", "R", "S", "A", "K"],
           ["N", "T", "N", "O", "T", "E"],
           ["G", "A", "M", "E", "E", "L"]
       ]
   },
       {
       id: 8,

       theme: "Sticks and Stones",
       difficulty: "Easy",
       spangram: "LEAFSTONES",

       words: [
           "GLOOM",
           "WEEPINBELL",
           "PANSAGE",
           "NUZLEAF",
            "EXEGGCUTE"
       ],

       grid: [
           ["E", "X", "E", "T", "U", "N"],
           ["E", "G", "C", "U", "Z", "E"],
           ["L", "G", "A", "S", "L", "A"],
           ["G", "E", "F", "T", "O", "F"],
           ["B", "L", "O", "O", "N", "E"],
           ["E", "N", "I", "M", "W", "S"],
           ["L", "E", "P", "E", "E", "A"],
           ["L", "G", "A", "S", "N", "P"]
       ]
   },

   { id: 9,
    theme: "Spaced Out...",
    difficulty: "Easy",
    spangram: "MOONSTONE",

    words: [
        "MUNNA",
        "NIDORINO",
        "NIDORINA",
        "CLEFAIRY",
        "JIGGLYPUFF"
    ],

    grid: [
           ["D", "N", "M", "F", "F", "M"],
           ["O", "I", "O", "U", "A", "U"],
           ["R", "I", "O", "P", "N", "N"],
           ["N", "A", "N", "Y", "G", "G"],
           ["C", "E", "S", "L", "N", "I"],
           ["L", "F", "T", "O", "I", "J"],
           ["A", "I", "O", "D", "O", "R"],
           ["Y", "R", "E", "N", "I", "N"]
    ]

   },
   { id: 10,
    theme: "Good Morning",
    difficulty: "Medium",
    spangram: "SUNSTONEEVO",

    words: [
        "GLOOM",
        "SUNKERN",
        "COTTONEE",
        "PETILIL",
        "HELIOPTILE"
    ],

    grid: [
           ["N", "R", "E", "P", "O", "I"],
           ["O", "E", "L", "T", "L", "E"],
           ["V", "K", "N", "I", "E", "E"],
           ["G", "E", "E", "U", "H", "N"],
           ["O", "L", "N", "S", "O", "T"],
           ["O", "M", "O", "T", "O", "T"],
           ["E", "L", "I", "S", "N", "C"],
           ["P", "T", "I", "L", "S", "U"]
    ]

   },


   {
    id: 11,

    theme: "Copycat!",
    difficulty: "Medium",
    spangram: "PIKACLONES",

    words: [
        "PACHIRISU",
        "DEDENNE",
        "PLUSLE",
        "MINUN",
        "EMOLGA",
        "PICHU"
    ],

    grid: [
           ["P", "U", "S", "L", "E", "U"],
           ["E", "I", "L", "P", "S", "I"],
           ["A", "M", "K", "I", "R", "H"],
           ["P", "G", "O", "A", "C", "A"],
           ["N", "I", "L", "U", "C", "P"],
           ["N", "E", "C", "H", "M", "L"],
           ["E", "D", "N", "I", "E", "O"],
           ["D", "E", "U", "N", "S", "N"]
    ]

   },

   {
    id: 12,

    theme: "Subzero",
    difficulty: "Medium",
    spangram: "ICESTONE",

    words: [
        "CETODDLE",
        "CRABRAWLER",
        "DARUMAKA",
        "SANDSHREW",
        "EEVEE"
    ],

    grid: [
           ["W", "E", "R", "H", "S", "A"],
           ["I", "C", "E", "D", "N", "S"],
           ["E", "R", "S", "T", "O", "N"],
           ["L", "A", "K", "A", "M", "E"],
           ["W", "B", "A", "E", "U", "R"],
           ["A", "R", "R", "L", "D", "A"],
           ["E", "V", "C", "D", "O", "T"],
           ["E", "E", "E", "D", "E", "C"]
    ]

   },



//        {
//        id: 6,

//        theme: "",
//        spangram: "",

//        words: [
//            "",
//            "",
//            "",
//            "",
//            ""
//        ],

//        grid: [
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""],
//            ["", "", "", "", "", ""]
//        ]
//    },

];
