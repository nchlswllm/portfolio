// Project-level presentation. Image metadata and default ordering remain in projects.js.
// Set year to a string here to override the range derived from image metadata.
// Optional layout settings: order (filenames), layout: "single", compact (filenames),
// and focal: { image, left: [filenames], right: [filenames] }.
const projectIndexOrder = [
    "fleur", "empty", "photobook", "offprint_concept", "feel", "in_passing", "a_collection_made_with_love",
    "poster_design", "halfway_crooks",
    "run_club", "album_covers", "sketchbook", "oil_paintings", "boeven",
    "akira", "helix_motors", "yoshitomo_nara"
];
const projectDetails = {
    feel: {
        title: "Feel",
        year: "2026",
        caption: "Feel, a concept book cover, 2026",
        rowWidths: { 1: .8 },
        mobileRowWidths: { 1: .8 }
    },
    in_passing: {
        title: "In Passing",
        year: "2026",
        caption: "Concept spread for “In Passing,” a poem by Lisel Mueller, 2026.",
        rowWidths: { 1: .8 },
        mobileRowWidths: { 1: .8 }
    },
    a_collection_made_with_love: {
        title: "A Collection, Made with Love",
        year: "2026",
        caption: "A Collection, Made with Love, a photobook cover, 2026",
        rowWidths: { 1: .8 },
        mobileRowWidths: { 1: .8 }
    },
    fleur: {
        title: "Fleur", caption: "A concept book featuring original illustrations and layout design by Nicholas Miller, 2026.",
        layout: "viewport-rows", rowsOnMobile: true,
        rowWidths: { 1: .595, 2: .595, 3: .595 },
        rowGaps: { 1: 10 }, rowEndInsets: { 1: 5 },
        rows: [
            ["fleur_00.jpg", "fleur_02.jpg"],
            ["fleur_spread_1_final.png"],
            ["fleur_spread_2_final.png"]
        ]
    },
    empty: {
        title: "We're Feeling Quite Empty",
        year: "2026",
        layout: "viewport-rows",
        rowWidths: { 1: .357, 2: .595, 3: .595, 4: .595, 5: .595 },
        mobileRowWidths: { 1: .6 },
        rows: [
            ["empty_cover.png"],
            ["pg1-2_empty.png"],
            ["pg3-4_empty.png"],
            ["pg5-6_empty.png"],
            ["pg7-8_empty.png"]
        ]
    },
    photobook: {
        title: "PhotoBook", caption: "Photo book of film I've taken over the years.", layout: "viewport-rows",
        rowWidths: { 1: .3, 2: .595, 3: .595, 4: .595, 5: .595 },
        rowAlignments: { 1: "left" }, rowLeftInset: .2025, mobileLeftAlignedImage: "cover_01.png",
        mobileImageWidths: { "cover_01.png": .3, "pg1-2.png": .595, "pg3-4.png": .595, "pg5-6.png": .595, "pg7-8.png": .595 },
        rows: [["cover_01.png"], ["pg1-2.png"], ["pg3-4.png"], ["pg5-6.png"], ["pg7-8.png"]]
    },
    run_club: {
        title: "Run Club",
        layout: "viewport-rows",
        lead: "running_playground.png",
        fullWidthRows: true,
        rows: [
            ["80srunning.webp", "HC_Running_2.webp", "lager_than_life2.webp"],
            ["puma_bigpeach_hc_poster_edited.webp", "board_games_night.webp", "twin_night.webp"]
        ]
    },
    halfway_crooks: {
        title: "Halfway Crooks",
        trimTopImages: ["menu_front.png", "menu_back.png"],
        rowGaps: { 4: 24 },
        supportingSingleRow: true, fillSupportingRow: true,
        supportingOrder: ["stammtisch-green.webp", "stammtisch-1.webp", "menu_front.png", "menu_back.png"],
        supportingGap: 10,
        layout: "viewport-rows",
        stackGap: 24,
        stackInset: { left: 0, top: 24, bottom: 24 },
        order: [
            "FUNday_.webp", "stammtisch-green.webp", "stammtisch-1.webp",
            "staff_show_digital_01.webp",
            "ig_post_final_czechbeerdays.webp", "ig_post_final_czechbeerdays_events.webp",
            "trivia_flyer_1080x1350_color.webp", "Eurovision_Poster.webp"
        ],
        rows: [
            ["ig_post_final_czechbeerdays.webp", "ig_post_final_czechbeerdays_events.webp", "staff_show_digital_01.webp"],
            ["FUNday_.webp", "trivia_flyer_1080x1350_color.webp", "Eurovision_Poster.webp"]
        ],
        stacks: [["stammtisch-green.webp", "stammtisch-1.webp"]]
    },
    boeven: {
        title: "Boeven",
        credit: "Made in collaboration with Emma Freymann of Family Brothers.",
        layout: "viewport-rows",
        topPair: { stack: ["boevenbartype.webp", "HC_Building.webp"], poster: "boeven_poster_final.webp", stackWidth: .35, gap: 24 },
        rowWidths: { 1: .8 }, rowGaps: { 1: 10 },
        imageScales: { "Boeven_Menu_example.webp": 1.2, "Boeven_Menu_example_back.webp": 1.2 },
        imageVerticalOffsets: { "Boeven_Menu_example.webp": -40, "Boeven_Menu_example_back.webp": -40 },
        originalImages: ["Boeven_Menu_example.webp", "Boeven_Menu_example_back.webp"],
        rows: [["Holiday_Hours_November.webp", "Holiday_Hours_December.webp", "Boeven_Menu_example.webp", "Boeven_Menu_example_back.webp"]],
        order: ["boevenbartype.webp", "HC_Building.webp", "boeven_poster_final.webp", "Holiday_Hours_November.webp", "Holiday_Hours_December.webp", "Boeven_Menu_example.webp", "Boeven_Menu_example_back.webp"]
    },
    akira: {
        title: "Akira",
        caption: "Illustrated Akira Zine, 2022",
        layout: "viewport-rows",
        order: [
            "FrontCover_Akira.webp", "akira.webp", "pg2_3_Akira.webp", "pg4_5_AKira.webp",
            "pg6_7_Akira.webp", "pg8_Akira.webp", "BackCover_Akira.webp"
        ]
    },
    poster_design: {
        title: "Poster Design", layout: "viewport-rows",
        caption: "Various posters I've made over the years that I think are worth sharing here.",
        fullWidthRows: true,
        gapPt: 12,
        rows: [
            ["basic_typography_poster.webp", "eameswirechair.webp", "ExhibitionPoster.webp"],
            ["whoaFINAL.webp", "whoa_poster1.webp", "whoa_poster2.webp"]
        ]
    },
    sketchbook: {
        title: "Sketchbook", caption: "Sketchbook scans 4 u.", width: .7,
        order: ["nicholas_scan01.webp", "nicholas_scan03.webp", "nicholas_scan04.webp", "nicholas_scan06.webp", "drawingspread.png"]
    },
    helix_motors: {
        title: "Helix Motors",
        year: "2022-2023",
        caption: "Internship for Helix Motors, 2022-2023",
        centeredPair: { images: ["helix_poster.webp", "hm_logo_3d.webp"], widths: [.4, .22], gap: 24, topSpacePt: 24 }
    },
    yoshitomo_nara: {
        title: "Yoshitomo Nara", width: .8,
        caption: "Museum Studies 'Yoshitomo Nara' Booklet, 2021",
        order: [
            "nara_FrontCover.webp", "nara_BackCover.webp", "nara_1st.webp",
            "nara_2-3.webp", "nara_4-5.webp", "nara_6-7.webp", "nara_8-9.webp",
            "nara_10-11.webp", "nara_12-13.webp", "nara_14-15.webp"
        ]
    },
    magazine_spreads: { title: "Magazine Spreads", width: .7 },
    album_covers: { title: "Album Covers" },
    offprint_concept: {
        title: "Offprint Concept",
        sideBySide: { left: "offprintbitmaponbitmap jpg.webp", right: ["offprintdetails-02 jpg.webp", "offprint_TYPE.webp"], width: .375, gap: 50 },
        mobileImageWidths: { "offprintbitmaponbitmap jpg.webp": .375, "offprintdetails-02 jpg.webp": .375, "offprint_TYPE.webp": .375 },
        year: "2024",
        caption: "Offprint concept poster w/ custom typography details. 2024",
        blendImages: ["offprintdetails-02 jpg.webp", "offprint_TYPE.webp"]
    },
    throneroom: { title: "Throne Room" },
    valiantmarketing_concept: { title: "Valiant Marketing Concept" },
    snappingdogs: { title: "Snapping Dogs" },
    oil_paintings: {
        title: "Oil Paintings", year: "2025", layout: "viewport-rows",
        rows: [
            ["japanfleur.png", "rose.png", "sunflower.png"],
            ["tulip.png", "wildflower.webp"]
        ]
    }
};
