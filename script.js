"use strict";

/* ---------- 1. DATA ----------
   Key "1-1" means Level 1, Term 1.
   level1Term1 comes from level1-term1.js                 */
const syllabusData = {
    "1-1": level1Term1
};

/* ---------- 2. HTML ELEMENTS ---------- */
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

const state = { level: 1, term: 1, query: "", loggedIn: false };
let lastFocused = null;  // button that opened the detail window

/* ---------- 3. FUNCTIONS ---------- */

/* Searching looks everywhere; otherwise only the selected level and term */
function getVisibleCourses() {
    const q = state.query.toLowerCase();
    const keys = q ? Object.keys(syllabusData) : [state.level + "-" + state.term];

    return keys.flatMap((key) => {
        const [level, term] = key.split("-");
        return (syllabusData[key] || [])
            .filter((c) => (c.name + " " + c.code).toLowerCase().includes(q))
            .map((c) => ({ ...c, level, term }));
    });
}

function formatHours(hours) {
    return hours ? hours + "h" : "-";
}

/* textContent is safe: text is never treated as HTML */
function makeElement(tag, text, className) {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
}

function renderTable() {
    const courses = getVisibleCourses();
    const searching = state.query !== "";
    const place = "Level " + state.level + ", Term " + state.term;

    courseBody.innerHTML = "";
    selectors.classList.toggle("dimmed", searching);
    courseHeading.textContent = searching
        ? 'Search results for "' + state.query + '"'
        : "Courses: " + place;

    if (courses.length === 0) {
        const tr = document.createElement("tr");
        const td = makeElement("td", searching
            ? 'No course found for "' + state.query + '".'
            : "Syllabus for " + place + " is not added yet.", "empty-cell");
        td.colSpan = 5;
        tr.append(td);
        courseBody.append(tr);
        courseSummary.textContent = "";
        return;
    }

    courses.forEach((course, index) => {
        const tr = makeElement("tr", "", "course-row");
        const nameTd = makeElement("td", course.name);
        if (searching) {
            nameTd.append(makeElement("span", "Level " + course.level + ", Term " + course.term, "where"));
        }

        const btn = makeElement("button", "View", "view-btn");
        btn.type = "button";
        btn.setAttribute("aria-label", "View details of " + course.name);
        const btnTd = document.createElement("td");
        btnTd.append(btn);

        tr.append(
            makeElement("td", index + 1),
            nameTd,
            makeElement("td", course.credit),
            makeElement("td", formatHours(course.hours)),
            btnTd
        );
        tr.addEventListener("click", () => openDetail(course, btn));
        courseBody.append(tr);
    });

    const totalCredit = courses.reduce((sum, c) => sum + c.credit, 0);
    courseSummary.textContent = courses.length + " courses | " + totalCredit + " credits";
}

/* Items are [title, description] pairs (topics) or plain text (books) */
function fillList(ul, items, fallback) {
    ul.innerHTML = "";
    (items.length ? items : [fallback]).forEach((item) => {
        const li = document.createElement("li");
        if (Array.isArray(item)) {
            const [title, text] = item;
            li.append(makeElement("strong", title));
            if (text) li.append(": " + text);
        } else {
            li.textContent = item;
        }
        ul.append(li);
    });
}

function openDetail(course, openerButton) {
    lastFocused = openerButton;

    $("detail-title").textContent = course.name;
    $("detail-meta").textContent = course.code + " | Credit: " + course.credit +
        " | Hours: " + formatHours(course.hours) +
        " | Level " + course.level + ", Term " + course.term;
    $("detail-desc").textContent = course.description || "";

    fillList($("detail-topics"), course.topics, "Topics will be added soon.");
    // Lab courses show requirements instead of books
    document.querySelector("#detail-books-box h3").textContent =
        course.requirements ? "Hardware and Software Requirements" : "Reference Books";
    fillList($("detail-books"), course.requirements || course.books, "Reference books will be added soon.");

    detail.scrollTop = 0;   // always start at the top
    detail.classList.add("open");
    overlay.classList.add("show");
    detail.setAttribute("aria-hidden", "false");
    detailClose.focus();
}

function closeDetail() {
    detail.classList.remove("open");
    overlay.classList.remove("show");
    detail.setAttribute("aria-hidden", "true");
    if (lastFocused) lastFocused.focus();
}

function setDark(isDark) {
    document.body.classList.toggle("dark", isDark);
    modeToggle.setAttribute("aria-pressed", String(isDark));
}

/* ---------- 4. USER ACTIONS ---------- */

/* Level and term buttons work the same way, so one function handles both */
function setupTabs(group, key) {
    group.addEventListener("click", (event) => {
        const chosen = event.target.closest(".tab-btn");
        if (!chosen) return;
        state[key] = Number(chosen.dataset[key]);
        state.query = "";
        searchBox.value = "";
        group.querySelectorAll(".tab-btn").forEach((b) => {
            b.setAttribute("aria-pressed", String(b === chosen));
        });
        renderTable();
    });
}
setupTabs(levelTabs, "level");
setupTabs(termTabs, "term");

function search() {
    state.query = searchBox.value.trim();
    renderTable();
}
searchBox.addEventListener("input", search);
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    search();
});

detailClose.addEventListener("click", closeDetail);
overlay.addEventListener("click", closeDetail);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && detail.classList.contains("open")) closeDetail();
});

modeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    setDark(isDark);
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) { /* blocked */ }
});

bookmarkBtn.addEventListener("click", () => {
    if (!state.loggedIn) {
        bookmarkHint.classList.add("alert");
        setTimeout(() => bookmarkHint.classList.remove("alert"), 2000);
        return;
    }
    const nowOn = bookmarkBtn.getAttribute("aria-pressed") !== "true";
    bookmarkBtn.setAttribute("aria-pressed", String(nowOn));
    bookmarkBtn.innerHTML = nowOn ? "&#9829;" : "&#9825;";
});

/* ---------- 5. START ---------- */
let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* ignore */ }

setDark(savedTheme ? savedTheme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
renderTable();