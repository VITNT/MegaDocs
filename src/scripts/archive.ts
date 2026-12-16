import { documentCount, gradeKm, termKm } from "../i18n";
import { setBilingual } from "./bilingual";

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
const pageTitle = getElement<HTMLElement>("#pageTitle");
const pageDescription = getElement<HTMLElement>("#pageDescription");
const libraryTitle = pageTitle.innerHTML;
const libraryDescription = pageDescription.innerHTML;
const resourceCount = getElement<HTMLElement>("#resourceCount");
const emptyState = getElement<HTMLElement>("#emptyState");
const gradeCrumb = document.querySelector<HTMLAnchorElement>("#gradeCrumb");
const termCrumb = getElement<HTMLButtonElement>("#termCrumb");
const termSeparator = getElement<SVGElement>(".term-separator");
const top = getElement<HTMLElement>("#top");

const resourceRows = [
  ...document.querySelectorAll<HTMLElement>(".resource-row"),
];
const gradeLinks = [...sidebar.querySelectorAll<HTMLAnchorElement>(".grade-button-label[href]")];
const termButtons = [...sidebar.querySelectorAll<HTMLButtonElement>(".term-button")];
const grade = top.dataset.grade;

function gradeLink(name: string) {
  return gradeLinks.find(link => link.parentElement?.dataset.grade === name);
}

// Keep bookmarks made before grade pages had permanent URLs.
const url = new URL(location.href);
const legacyGrade = url.searchParams.get("grade");
if (!grade && legacyGrade) {
  const target = gradeLink(legacyGrade);
  if (target) {
    url.pathname = target.pathname;
    url.searchParams.delete("grade");
    location.replace(url);
  }
}

function renderTerm() {
  if (!grade || !termButtons.length) return;
  const requested = new URLSearchParams(location.search).get("term");
  const term = termButtons.find(button =>
    button.dataset.grade === grade && button.dataset.term === requested
  )?.dataset.term;

  let visible = 0;
  for (const row of resourceRows) {
    row.hidden = !!term && row.dataset.term !== term && row.dataset.term !== "All terms";
    if (!row.hidden) visible++;
  }
  const count = documentCount(visible);
  setBilingual(resourceCount, count.en, count.km);
  emptyState.hidden = visible !== 0;

  if (term) {
    setBilingual(pageTitle, `${grade} — ${term}`, `${gradeKm(grade)} — ${termKm(term)}`);
    setBilingual(pageDescription,
      visible ? "Revision notes for this exam term." : "No notes have been added for this exam term.",
      visible ? "កំណត់ចំណាំរំលឹកមេរៀនសម្រាប់ការប្រឡងត្រីមាសនេះ។" : "មិនទាន់មានកំណត់ចំណាំសម្រាប់ការប្រឡងត្រីមាសនេះទេ។",
    );
    setBilingual(termCrumb, term, termKm(term));
    gradeCrumb?.removeAttribute("aria-current");
  } else {
    pageTitle.innerHTML = libraryTitle;
    pageDescription.innerHTML = libraryDescription;
    gradeCrumb?.setAttribute("aria-current", "page");
  }
  termCrumb.hidden = !term;
  termSeparator.toggleAttribute("hidden", !term);
  termCrumb.classList.toggle("current", !!term);

  for (const button of termButtons) {
    const active = button.dataset.grade === grade && button.dataset.term === term;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
}

function closeMenu(): void {
  sidebar.classList.remove("open");
  scrim.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

function scrollToTop(): void {
  top.scrollIntoView();
}

for (const toggle of sidebar.querySelectorAll<HTMLButtonElement>(".term-toggle")) {
  const drawer = getElement<HTMLElement>(`#${toggle.getAttribute("aria-controls")}`);
  toggle.addEventListener("click", () => {
    drawer.inert = !drawer.inert;
    toggle.setAttribute("aria-expanded", String(!drawer.inert));
  });
}

for (const button of termButtons) {
  button.addEventListener("click", () => {
    const target = gradeLink(button.dataset.grade!);
    if (!target) return;
    const next = new URL(target.href);
    next.searchParams.set("term", button.dataset.term!);
    if (grade !== button.dataset.grade) {
      location.assign(next);
      return;
    }
    if (next.href !== location.href) history.pushState(null, "", next);
    renderTerm();
    closeMenu();
    scrollToTop();
  });
}

window.addEventListener("popstate", renderTerm);
termCrumb.addEventListener("click", scrollToTop);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

menuButton.addEventListener("click", () => {
  const isOpen = !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", isOpen);
  scrim.hidden = !isOpen;
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

scrim.addEventListener("click", closeMenu);

renderTerm();
