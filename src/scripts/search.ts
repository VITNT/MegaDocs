// Site-wide search dialog, shared by every page that renders Search.astro.
import { khmerDigits, pageLinks } from "../i18n";
import { bilingual, setBilingual } from "./bilingual";
import type { SearchEntry } from "./search-types";

const MAX_RESULTS = 60;
const hint = {
  en: "Search exam notes, answer keys, AP and SAT tips, and resources.",
  km: "ស្វែងរកកំណត់ចំណាំប្រឡង ចម្លើយសៀវភៅសិក្សា គន្លឹះ AP និង SAT និងធនធាន។",
};

const searchButton = document.querySelector<HTMLButtonElement>("#searchButton");
const searchDialog = document.querySelector<HTMLDialogElement>("#searchDialog");
const searchInput = document.querySelector<HTMLInputElement>("#searchInput");
const searchResults = document.querySelector<HTMLElement>("#searchResults");
const searchStatus = document.querySelector<HTMLElement>("#searchStatus");
const closeButton = document.querySelector<HTMLButtonElement>("#closeSearch");

let index: SearchEntry[] | null = null;
let loading: Promise<void> | null = null;

function loadIndex(): Promise<void> {
  loading ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((entries: SearchEntry[]) => {
      index = entries;
    })
    .catch(() => {
      loading = null; // allow a retry on the next open
      if (searchStatus)
        setBilingual(
          searchStatus,
          "Search couldn't load. Check your connection and try again.",
          "មិនអាចផ្ទុកការស្វែងរកបានទេ។ សូមពិនិត្យការតភ្ជាប់ ហើយព្យាយាមម្តងទៀត។",
        );
    });
  return loading;
}

function resultCount(count: number): { en: string; km: string } {
  return {
    en: `${count} result${count === 1 ? "" : "s"}`,
    km: `លទ្ធផល ${khmerDigits(count)}`,
  };
}

function renderResult(item: SearchEntry): HTMLAnchorElement {
  const link = document.createElement("a");
  link.href = pageLinks(location.pathname).link(item.h);
  link.className = "search-result";
  if (item.x) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  const title = document.createElement("strong");
  title.textContent = item.t;
  if (item.tl) title.lang = item.tl;
  const context = document.createElement("small");
  context.append(bilingual(item.en, item.km));
  link.append(title, context);
  return link;
}

function updateSearch(): void {
  if (!searchInput || !searchResults || !searchStatus) return;
  const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  searchResults.replaceChildren();

  if (!words.length) {
    setBilingual(searchStatus, hint.en, hint.km);
    return;
  }
  if (!index) {
    setBilingual(searchStatus, "Loading…", "កំពុងផ្ទុក…");
    return;
  }

  // Titles that contain every word rank above matches found only in the context.
  const matches = index
    .filter((item) => words.every((word) => item.s.includes(word)))
    .map((item) => {
      const title = item.t.toLowerCase();
      return { item, score: words.every((word) => title.includes(word)) ? 0 : 1 };
    })
    .sort((a, b) => a.score - b.score)
    .map(({ item }) => item);

  searchResults.append(...matches.slice(0, MAX_RESULTS).map(renderResult));

  if (!matches.length) {
    setBilingual(
      searchStatus,
      "Nothing found. Try a subject, grade, or a shorter word.",
      "រកមិនឃើញទេ។ សូមសាកល្បងមុខវិជ្ជា ថ្នាក់ ឬពាក្យខ្លីជាងនេះ។",
    );
  } else {
    const count = resultCount(matches.length);
    const shown = matches.length > MAX_RESULTS;
    setBilingual(
      searchStatus,
      shown ? `${count.en} found. Showing the first ${MAX_RESULTS}.` : `${count.en} found`,
      shown ? `រកឃើញ${count.km}។ បង្ហាញ ${khmerDigits(MAX_RESULTS)} ដំបូង។` : `រកឃើញ${count.km}`,
    );
  }
}

function openSearch(): void {
  if (!searchDialog) return;
  // Close a mobile sidebar first so it isn't left open behind the dialog.
  document.querySelector("#sidebar")?.classList.remove("open");
  const scrim = document.querySelector<HTMLElement>("#scrim");
  if (scrim) scrim.hidden = true;
  document.querySelector("#menuButton")?.setAttribute("aria-expanded", "false");

  if (!searchDialog.open) searchDialog.showModal();
  searchInput?.focus();
  updateSearch();
  if (!index) loadIndex().then(updateSearch);
}

if (searchButton && searchDialog) {
  searchButton.addEventListener("click", openSearch);
  // Fetch the index early once the reader shows intent, so results are instant.
  searchButton.addEventListener("pointerenter", () => void loadIndex(), { once: true });
  closeButton?.addEventListener("click", () => searchDialog.close());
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
  searchDialog.addEventListener("close", () => searchButton.focus({ preventScroll: true }));
  searchInput?.addEventListener("input", updateSearch);
  // A result can point to a heading on the current page; close so it's visible.
  searchResults?.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a.search-result");
    if (!link || link.target === "_blank") return;
    if (link.pathname !== location.pathname || !link.hash) {
      searchDialog.close();
      return;
    }
    // Same page: the modal blocks the browser's own jump, so scroll after closing.
    event.preventDefault();
    searchDialog.close();
    history.pushState(null, "", link.hash);
    document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
  });
}
