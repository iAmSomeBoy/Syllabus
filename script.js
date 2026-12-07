"use strict";

/* =====================================================
   Higher Syllabus - script.js
   Steps: 1) data  2) find HTML elements  3) functions
          4) listen for clicks/typing  5) start the page
   ===================================================== */


/* ---------- 1. DATA ----------
   SAMPLE DATA only, to test the design.
   Replace it with the real syllabus later.
   Key "1-1" means Level 1, Term 1.                        */
const syllabusData = {
    "1-1": [
        {
            name: "Structured Programming", credit: 3, hours: "21h",
            topics: ["Variables and data types", "Loops and conditions", "Functions and arrays", "Pointers and files"],
            books: ["Programming in ANSI C - E. Balagurusamy"]
        },
        {
            name: "Structured Programming Lab", credit: 1.5, hours: "21h",
            topics: ["Practice problems on loops, arrays and functions"],
            books: []
        },
        {
            name: "Discrete Mathematics", credit: 3, hours: "21h",
            topics: ["Logic and proofs", "Sets and relations", "Counting", "Graphs"],
            books: ["Discrete Mathematics and Its Applications - Kenneth Rosen"]
        },
        { name: "Physics", credit: 3, hours: "21h", topics: [], books: [] },
        { name: "English Communication", credit: 2, hours: "14h", topics: [], books: [] }
    ],
    "1-2": [
        {
            name: "Object Oriented Programming", credit: 3, hours: "21h",
            topics: ["Classes and objects", "Inheritance", "Polymorphism", "Exception handling"],
            books: ["Java: The Complete Reference - Herbert Schildt"]
        },
        {
            name: "Data Structures", credit: 3, hours: "21h",
            topics: ["Arrays and linked lists", "Stacks and queues", "Trees", "Hashing"],
            books: ["Fundamentals of Data Structures - Horowitz and Sahni"]
        },
        { name: "Calculus", credit: 3, hours: "21h", topics: [], books: [] },
        { name: "Digital Logic Design", credit: 3, hours: "21h", topics: [], books: [] }
    ],
    "2-1": [
        {
            name: "Algorithms", credit: 3, hours: "21h",
            topics: ["Complexity analysis", "Sorting and searching", "Greedy and dynamic programming", "Graph algorithms"],
            books: ["Introduction to Algorithms - Cormen et al."]
        },
        {
            name: "Database Systems", credit: 3, hours: "21h",
            topics: ["ER model", "Relational algebra", "SQL", "Normalization"],
            books: ["Database System Concepts - Silberschatz, Korth, Sudarshan"]
        },
        { name: "Statistics", credit: 3, hours: "21h", topics: [], books: [] }
    ]
};


/* ---------- 2. FIND HTML ELEMENTS ----------
   getElementById finds an element using its id.           */
const $ = (id) => document.getElementById(id);

const searchForm = $("search-form");
const searchBox = $("search-box");
const levelTabs = $("level-tabs");
const termTabs = $("term-tabs");
const selectors = $("selectors");
const courseHeading = $("course-heading");
const courseSummary = $("course-summary");
const courseBody = $("course-body");
const detail = $("course-detail");
const overlay = $("overlay");
const detailClose = $("detail-close");
const modeToggle = $("mode-toggle");
const bookmarkBtn = $("bookmark-btn");
const bookmarkHint = $("bookmark-hint");

/* The page remembers what the user selected */
const state = {
    level: 1,
    term: 1,
    query: "",
    loggedIn: false      // becomes true after a real login system exists
};

let lastFocused = null;  // remembers which button opened the detail window


/* ---------- 3. FUNCTIONS ---------- */

/* Which courses should the table show right now? */
function getVisibleCourses() {
    // Case A: user is searching -> look in ALL levels and terms
    if (state.query !== "") {
        const q = state.query.toLowerCase();
        const results = [];
        for (const key in syllabusData) {
            const [level, term] = key.split("-");
            syllabusData[key].forEach((course) => {
                if (course.name.toLowerCase().includes(q)) {
                    results.push({ ...course, level: level, term: term });
                }
            });
        }
        return results;
    }

    // Case B: normal view -> only the selected level and term
    const list = syllabusData[state.level + "-" + state.term] || [];
    return list.map((course) => ({ ...course, level: state.level, term: state.term }));
}

/* Make one <td> with plain text (textContent is safe) */
function makeCell(text) {
    const td = document.createElement("td");
    td.textContent = text;
    return td;
}

/* Draw the table */
function renderTable() {
    const courses = getVisibleCourses();
    const searching = state.query !== "";

    courseBody.innerHTML = "";                       // clear old rows
    selectors.classList.toggle("dimmed", searching); // fade tabs while searching

    // Heading text
    courseHeading.textContent = searching
        ? 'Search results for "' + state.query + '"'
        : "Courses: Level " + state.level + ", Term " + state.term;

    // Nothing to show -> placeholder row
    if (courses.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 5;
        td.className = "empty-cell";
        td.textContent = searching
            ? 'No course found for "' + state.query + '".'
            : "Syllabus for Level " + state.level + ", Term " + state.term + " is not added yet.";
        tr.appendChild(td);
        courseBody.appendChild(tr);
        courseSummary.textContent = "";
        return;
    }

    // One row per course
    let totalCredit = 0;
    courses.forEach((course, index) => {
        totalCredit += course.credit;

        const tr = document.createElement("tr");
        tr.className = "course-row";

        tr.appendChild(makeCell(index + 1));

        // Name cell (+ small "Level x, Term y" line while searching)
        const nameTd = makeCell(course.name);
        if (searching) {
            const where = document.createElement("span");
            where.className = "where";
            where.textContent = "Level " + course.level + ", Term " + course.term;
            nameTd.appendChild(where);
        }
        tr.appendChild(nameTd);

        tr.appendChild(makeCell(course.credit));
        tr.appendChild(makeCell(course.hours));

        // View button
        const btnTd = document.createElement("td");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "view-btn";
        btn.textContent = "View";
        btn.setAttribute("aria-label", "View details of " + course.name);
        btnTd.appendChild(btn);
        tr.appendChild(btnTd);

        // Clicking anywhere on the row opens the detail window
        tr.addEventListener("click", () => openDetail(course, btn));

        courseBody.appendChild(tr);
    });

    courseSummary.textContent = courses.length + " courses | " + totalCredit + " credits";
}

/* Fill a <ul> with items (or one fallback line) */
function fillList(ul, items, fallback) {
    ul.innerHTML = "";
    const list = items.length > 0 ? items : [fallback];
    list.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
    });
}

/* Open the sliding detail window */
function openDetail(course, openerButton) {
    lastFocused = openerButton;

    $("detail-title").textContent = course.name;
    $("detail-meta").textContent =
        "Credit: " + course.credit + " | Hours: " + course.hours +
        " | Level " + course.level + ", Term " + course.term;

    fillList($("detail-topics"), course.topics, "Topics will be added soon.");
    fillList($("detail-books"), course.books, "Reference books will be added soon.");

    detail.classList.add("open");
    overlay.classList.add("show");
    detail.setAttribute("aria-hidden", "false");
    detailClose.focus();
}

/* Close the detail window */
function closeDetail() {
    detail.classList.remove("open");
    overlay.classList.remove("show");
    detail.setAttribute("aria-hidden", "true");
    if (lastFocused) lastFocused.focus();   // give focus back
}

/* Mark exactly one button of a group as selected */
function markSelected(groupElement, chosenButton) {
    groupElement.querySelectorAll(".tab-btn").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === chosenButton));
    });
}

/* Dark / light mode */
function setDark(isDark) {
    document.body.classList.toggle("dark", isDark);
    modeToggle.setAttribute("aria-pressed", String(isDark));
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) { /* storage may be blocked; ignore */ }
}


/* ---------- 4. LISTEN FOR USER ACTIONS ---------- */

// Level buttons
levelTabs.addEventListener("click", (event) => {
    const btn = event.target.closest(".tab-btn");
    if (!btn) return;
    state.level = Number(btn.dataset.level);
    state.query = "";
    searchBox.value = "";
    markSelected(levelTabs, btn);
    renderTable();
});

// Term buttons
termTabs.addEventListener("click", (event) => {
    const btn = event.target.closest(".tab-btn");
    if (!btn) return;
    state.term = Number(btn.dataset.term);
    state.query = "";
    searchBox.value = "";
    markSelected(termTabs, btn);
    renderTable();
});

// Search: live while typing, and also on Enter / Search button
searchBox.addEventListener("input", () => {
    state.query = searchBox.value.trim();
    renderTable();
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();             // stop the page from reloading
    state.query = searchBox.value.trim();
    renderTable();
});

// Close detail window: X button, dark background, or Escape key
detailClose.addEventListener("click", closeDetail);
overlay.addEventListener("click", closeDetail);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && detail.classList.contains("open")) closeDetail();
});

// Dark mode button
modeToggle.addEventListener("click", () => {
    setDark(!document.body.classList.contains("dark"));
});

// Bookmark button
bookmarkBtn.addEventListener("click", () => {
    if (!state.loggedIn) {
        // Not logged in: make the hint stand out for 2 seconds
        bookmarkHint.classList.add("alert");
        setTimeout(() => bookmarkHint.classList.remove("alert"), 2000);
        return;
    }
    const nowOn = bookmarkBtn.getAttribute("aria-pressed") !== "true";
    bookmarkBtn.setAttribute("aria-pressed", String(nowOn));
    bookmarkBtn.innerHTML = nowOn ? "&#9829;" : "&#9825;";   // filled / empty heart
});


/* ---------- 5. START ---------- */
let savedTheme = null;
try {
    savedTheme = localStorage.getItem("theme");
} catch (e) { /* ignore */ }

if (savedTheme === "dark") {
    setDark(true);
} else if (savedTheme === null && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setDark(true);                      // follow the device setting the first time
}

renderTable();