import { documentCount, gradeKm, termKm } from "../i18n";
import { bilingual, setBilingual } from "./bilingual";

interface ArchiveState {
  grade: string | null;
  term: string | null;
}

const isJomlery =
  document.querySelector("#top")?.getAttribute("data-library") === "jomlery";
const searchHint = isJomlery
  ? { en: "Search all Khmer Answer PDFs.", km: "ស្វែងរកឯកសារ PDF ចម្លើយខ្មែរទាំងអស់។" }
  : { en: "Search across all grades and terms.", km: "ស្វែងរកគ្រប់ថ្នាក់ និងគ្រប់ត្រីមាស។" };
const availableGrades = [
  ...document.querySelectorAll<HTMLElement>(".grade-button"),
].map((button) => button.dataset.grade);
const requestedGrade = new URLSearchParams(window.location.search).get("grade");
const initialGrade = availableGrades.includes(requestedGrade ?? "")
  ? requestedGrade
  : null;

const state: ArchiveState = {
  grade: initialGrade,
  term: null,
};

const openGrades = new Set(initialGrade ? [initialGrade] : []);

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }

  return element;
}

const sidebar = getElement<HTMLElement>("#sidebar");
const scrim = getElement<HTMLElement>("#scrim");
const menuButton = getElement<HTMLButtonElement>("#menuButton");
const searchInput = getElement<HTMLInputElement>("#searchInput");
const pageTitle = getElement<HTMLElement>("#pageTitle");
const pageDescription = getElement<HTMLElement>("#pageDescription");
// Both hold bilingual markup, so keep the HTML rather than flattened text.
const libraryTitle = pageTitle.innerHTML;
const libraryDescription = pageDescription.innerHTML;
const resourceCount = getElement<HTMLElement>("#resourceCount");
const emptyState = getElement<HTMLElement>("#emptyState");
const archiveCrumb = getElement<HTMLButtonElement>("#archiveCrumb");
const gradeCrumb = getElement<HTMLButtonElement>("#gradeCrumb");
const termCrumb = getElement<HTMLButtonElement>("#termCrumb");
const gradeSeparator = getElement<SVGElement>(".grade-separator");
const termSeparator = getElement<SVGElement>(".term-separator");
const top = getElement<HTMLElement>("#top");

const resourceRows = [
  ...document.querySelectorAll<HTMLElement>(".resource-row"),
];
const gradeButtons = [
  ...document.querySelectorAll<HTMLButtonElement>(".grade-button"),
];
const termButtons = [
  ...document.querySelectorAll<HTMLButtonElement>(".term-button"),
];

function matchesCurrentView(resource: HTMLElement): boolean {
  const matchesGrade = !state.grade || resource.dataset.grade === state.grade;
  const matchesTerm =
    !state.term ||
    resource.dataset.term === state.term ||
    resource.dataset.term === "All terms";
  return matchesGrade && matchesTerm;
}

function updateResources(): number {
  let visibleResources = 0;

  resourceRows.forEach((resource) => {
    const isVisible = matchesCurrentView(resource);
    resource.hidden = !isVisible;

    if (isVisible) visibleResources += 1;
  });

  return visibleResources;
}

function updatePageCopy(visibleResources: number): void {
  const isArchive = !state.grade;
  const isGrade = Boolean(state.grade && !state.term);

  const grade = state.grade ?? "";
  const term = state.term ?? "";

  if (isArchive) pageTitle.innerHTML = libraryTitle;
  else if (isGrade) setBilingual(pageTitle, grade, gradeKm(grade));
  else
    setBilingual(
      pageTitle,
      `${grade} — ${term}`,
      `${gradeKm(grade)} — ${termKm(term)}`,
    );

  if (isArchive) {
    pageDescription.innerHTML = libraryDescription;
  } else if (isGrade) {
    if (!isJomlery)
      setBilingual(
        pageDescription,
        `Past exam notes available for ${grade}.`,
        `កំណត់ចំណាំប្រឡងសម្រាប់${gradeKm(grade)}។`,
      );
    else if (visibleResources)
      setBilingual(
        pageDescription,
        `Textbook answer keys available for ${grade}.`,
        `ចម្លើយសៀវភៅសិក្សាសម្រាប់${gradeKm(grade)}។`,
      );
    else
      setBilingual(
        pageDescription,
        `Answer keys for ${grade} are coming soon.`,
        `ចម្លើយសម្រាប់${gradeKm(grade)} នឹងមានឆាប់ៗនេះ។`,
      );
  } else if (visibleResources > 0) {
    setBilingual(
      pageDescription,
      "Revision notes for this exam term.",
      "កំណត់ចំណាំរំលឹកមេរៀនសម្រាប់ការប្រឡងត្រីមាសនេះ។",
    );
  } else {
    setBilingual(
      pageDescription,
      "No notes have been added for this exam term.",
      "មិនទាន់មានកំណត់ចំណាំសម្រាប់ការប្រឡងត្រីមាសនេះទេ។",
    );
  }

  const count = documentCount(visibleResources);
  setBilingual(resourceCount, count.en, count.km);
  emptyState.hidden = visibleResources !== 0;
  if (isJomlery) {
    setBilingual(
      emptyState.querySelector("h3")!,
      "Answer keys coming soon",
      "ចម្លើយនឹងមានឆាប់ៗនេះ",
    );
    setBilingual(
      emptyState.querySelector("p")!,
      "No PDFs have been added for this grade yet.",
      "មិនទាន់មាន PDF សម្រាប់ថ្នាក់នេះនៅឡើយទេ។",
    );
  }
}

function updateBreadcrumbs(): void {
  const isArchive = !state.grade;
  const isGrade = Boolean(state.grade && !state.term);

  if (state.grade) setBilingual(gradeCrumb, state.grade, gradeKm(state.grade));
  else gradeCrumb.replaceChildren();
  gradeCrumb.hidden = isArchive;
  gradeSeparator.toggleAttribute("hidden", isArchive);
  gradeCrumb.classList.toggle("current", isGrade);

  if (state.term) setBilingual(termCrumb, state.term, termKm(state.term));
  else termCrumb.replaceChildren();
  termCrumb.hidden = !state.term;
  termSeparator.toggleAttribute("hidden", !state.term);
  termCrumb.classList.toggle("current", Boolean(state.term));
}

function updateNavigation(): void {
  gradeButtons.forEach((button) => {
    const grade = button.dataset.grade ?? "";
    button.classList.toggle("active", grade === state.grade);
    if (isJomlery)
      button.setAttribute("aria-pressed", String(grade === state.grade));
    else button.setAttribute("aria-expanded", String(openGrades.has(grade)));
    const drawer = document.getElementById(
      button.getAttribute("aria-controls") ?? "",
    );
    if (drawer) drawer.inert = !openGrades.has(grade);
  });

  termButtons.forEach((button) => {
    const isActive =
      button.dataset.grade === state.grade &&
      button.dataset.term === state.term;
    button.classList.toggle("active", isActive);
    if (isActive) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

function render(): void {
  const visibleResources = updateResources();
  updatePageCopy(visibleResources);
  updateBreadcrumbs();
  updateNavigation();
}

function closeMenu(): void {
  sidebar.classList.remove("open");
  scrim.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

function scrollToTop(): void {
  top.scrollIntoView();
}

gradeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const grade = button.dataset.grade ?? "";

    if (isJomlery) {
      state.grade = grade;
      state.term = null;
      render();
      closeMenu();
      scrollToTop();
      return;
    }

    if (openGrades.has(grade)) {
      openGrades.delete(grade);
    } else {
      openGrades.add(grade);
    }

    render();
  });
});

termButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.grade = button.dataset.grade ?? null;
    state.term = button.dataset.term ?? null;

    if (state.grade) openGrades.add(state.grade);

    render();
    closeMenu();
    scrollToTop();
  });
});

const searchDialog = getElement<HTMLDialogElement>("#searchDialog");
const searchResults = getElement<HTMLElement>("#searchResults");
const searchStatus = getElement<HTMLElement>("#searchStatus");

function updateSearch(): void {
  const words = searchInput.value
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  searchResults.replaceChildren();
  const matches = words.length
    ? resourceRows.filter((row) =>
        words.every((word) => row.dataset.title?.toLowerCase().includes(word)),
      )
    : [];
  matches.forEach((row) => {
    const link = document.createElement("a");
    link.href = (row as HTMLAnchorElement).href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.className = "search-result";
    const title = document.createElement("strong");
    title.textContent = row.querySelector("strong")?.textContent ?? "";
    title.lang = row.querySelector("strong")?.lang ?? "";
    const context = document.createElement("small");
    const rowGrade = row.dataset.grade ?? "";
    const rowTerm = row.dataset.term ?? "";
    // Read only the language-neutral text of the row's <small> (type · subject);
    // the grade is rebuilt here in both languages.
    const detail = [...(row.querySelector("small")?.childNodes ?? [])]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent)
      .join("")
      .replace(/\s*·\s*$/, "");
    const join = (parts: string[]) => parts.filter(Boolean).join(" · ");
    context.append(
      bilingual(
        join([rowGrade, rowTerm, detail]),
        join([
          rowGrade && gradeKm(rowGrade),
          rowTerm && termKm(rowTerm),
          detail,
        ]),
      ),
    );
    link.append(title, context);
    searchResults.append(link);
  });
  if (!words.length) setBilingual(searchStatus, searchHint.en, searchHint.km);
  else if (matches.length) {
    const count = documentCount(matches.length);
    setBilingual(searchStatus, `${count.en} found`, `រកឃើញ${count.km}`);
  } else
    setBilingual(
      searchStatus,
      `No documents found. Try a different title, grade, ${isJomlery ? "or subject." : "term, or subject."}`,
      `រកមិនឃើញឯកសារទេ។ សូមសាកល្បងចំណងជើង ថ្នាក់ ${isJomlery ? "ឬមុខវិជ្ជាផ្សេង។" : "ត្រីមាស ឬមុខវិជ្ជាផ្សេង។"}`,
    );
}

function openSearch(): void {
  closeMenu();
  if (!searchDialog.open) searchDialog.showModal();
  updateSearch();
  searchInput.focus();
}

getElement<HTMLButtonElement>("#searchButton").addEventListener(
  "click",
  openSearch,
);
getElement<HTMLButtonElement>("#closeSearch").addEventListener("click", () =>
  searchDialog.close(),
);
searchDialog.addEventListener("click", (event) => {
  const bounds = searchDialog.getBoundingClientRect();
  if (
    event.target === searchDialog &&
    (event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom)
  )
    searchDialog.close();
});
searchDialog.addEventListener("close", () => {
  getElement<HTMLButtonElement>("#searchButton").focus();
});
searchInput.addEventListener("input", updateSearch);

archiveCrumb.addEventListener("click", () => {
  state.grade = null;
  state.term = null;
  render();
  scrollToTop();
});

gradeCrumb.addEventListener("click", () => {
  state.term = null;
  render();
  scrollToTop();
});

termCrumb.addEventListener("click", scrollToTop);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openSearch();
  }

  if (event.key === "Escape") {
    searchInput.blur();
    closeMenu();
  }
});

menuButton.addEventListener("click", () => {
  const isOpen = !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", isOpen);
  scrim.hidden = !isOpen;
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

scrim.addEventListener("click", closeMenu);

render();
