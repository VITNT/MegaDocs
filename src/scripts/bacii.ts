import {
  bandMinimum,
  coreTotal,
  gradeBands,
  gradeFor,
  tracks,
  type TrackId,
} from "../data/bacii";
import { khmerDigits } from "../i18n";
import { setBilingual } from "./bilingual";

const storageKey = "megadocs-bacii";

interface SavedState {
  track: TrackId;
  scores: Record<string, string>;
}

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing required element: ${selector}`);
  return element;
}

const form = getElement<HTMLFormElement>("#estimator");
const card = getElement<HTMLElement>("#resultCard");
const letter = getElement<HTMLElement>("#resultLetter");
const label = getElement<HTMLElement>("#resultLabel");
const status = getElement<HTMLElement>("#resultStatus");
const totalOut = getElement<HTMLElement>("#resultTotal");
const percentOut = getElement<HTMLElement>("#resultPercent");
const bonusOut = getElement<HTMLElement>("#resultBonus");
const enteredOut = getElement<HTMLElement>("#resultEntered");
const nextOut = getElement<HTMLElement>("#resultNext");
const announce = getElement<HTMLElement>("#resultAnnounce");
const scaleFill = getElement<HTMLElement>("#scaleFill");
const miniTotal = getElement<HTMLElement>("#miniTotal");
const miniLetter = getElement<HTMLElement>("#miniLetter");
const scoreInputs = [
  ...form.querySelectorAll<HTMLInputElement>("input[data-subject]"),
];

/** Up to two decimals, trailing zeros dropped. */
function format(value: number): string {
  return String(Math.round(value * 100) / 100);
}

function both(value: number | string): { en: string; km: string } {
  const text = typeof value === "number" ? format(value) : value;
  return { en: text, km: khmerDigits(text) };
}

function setNumber(element: Element, value: number | string): void {
  const { en, km } = both(value);
  setBilingual(element, en, km);
}

function selectedTrack(): TrackId {
  const value = new FormData(form).get("track");
  return value === "social" ? "social" : "science";
}

/** A usable score, or null when the field is blank or out of range. */
function readScore(input: HTMLInputElement): number | null {
  if (input.value.trim() === "" || !input.validity.valid) return null;
  const value = input.valueAsNumber;
  return Number.isFinite(value) ? value : null;
}

// --- Validation state (mirrors :user-invalid into ARIA) ---------------------

function syncInvalid(input: HTMLInputElement): void {
  const invalid = input.matches(":user-invalid");
  input.setAttribute("aria-invalid", String(invalid));
  const errorId = input.dataset.error ?? "";
  const ids = (input.getAttribute("aria-describedby") ?? "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (invalid) ids.push(errorId);
  input.setAttribute("aria-describedby", ids.join(" "));
}

// --- Sliders (always mirror the number box; the box keeps exact values) -------

function sliderFor(input: HTMLInputElement): HTMLInputElement {
  return form.querySelector<HTMLInputElement>(`[data-slider-for="${input.id}"]`)!;
}

function syncSlider(input: HTMLInputElement): void {
  const slider = sliderFor(input);
  const max = Number(input.dataset.max);
  const blank = input.value.trim() === "";
  const raw = input.valueAsNumber;
  // A range input clamps to min/max and snaps to its 0.5 step on its own.
  slider.value = blank || !Number.isFinite(raw) ? "0" : String(raw);
  slider.toggleAttribute("data-empty", blank);
  const value = Number(slider.value);
  slider.style.setProperty("--fill", `${(value / max) * 100}%`);
  const { en, km } = both(value);
  slider.setAttribute(
    "aria-valuetext",
    document.documentElement.lang === "km"
      ? `${km} លើ ${khmerDigits(max)}`
      : `${en} of ${max}`,
  );
}

// --- Rendering ---------------------------------------------------------------

let announceTimer: number | undefined;

function render(): void {
  const trackId = selectedTrack();
  const track = tracks.find((item) => item.id === trackId)!;

  form.querySelectorAll<HTMLFieldSetElement>(".subject-list").forEach((list) => {
    list.hidden = list.dataset.track !== trackId;
  });

  let core = 0;
  let bonus = 0;
  let entered = 0;

  scoreInputs
    .filter((input) => input.id.startsWith(`${trackId}-`))
    .forEach((input) => {
      const max = Number(input.dataset.max);
      const score = readScore(input);
      const chip = form.querySelector<HTMLElement>(`[data-grade-for="${input.id}"]`)!;
      syncSlider(input);

      if (score === null) {
        chip.dataset.band = "none";
        chip.querySelector("[data-letter]")!.textContent = "–";
        return;
      }

      entered += 1;
      const band = gradeFor(score, max);
      chip.dataset.band = band.grade;
      chip.querySelector("[data-letter]")!.textContent = band.grade;

      if (input.dataset.bonusFrom) bonus += Math.max(0, score - Number(input.dataset.bonusFrom));
      else core += score;
    });

  const total = core + bonus;
  const share = total / coreTotal;
  const hasScores = entered > 0;
  const band = gradeFor(total, coreTotal);

  setNumber(totalOut, total);
  setNumber(percentOut, `${format(share * 100)}%`);
  setNumber(bonusOut, `+${format(bonus)}`);
  setNumber(enteredOut, `${entered} / ${track.subjects.length}`);
  scaleFill.style.setProperty("--fill", `${Math.min(share, 1) * 100}%`);
  miniTotal.textContent = format(total);

  if (!hasScores) {
    card.dataset.band = "none";
    letter.textContent = "–";
    miniLetter.textContent = "–";
    setBilingual(label, "Enter your scores to see your grade.", "បញ្ចូលពិន្ទុ ដើម្បីមើលនិទ្ទេសរបស់អ្នក។");
    status.hidden = true;
    nextOut.replaceChildren();
    announce.replaceChildren();
    return;
  }

  card.dataset.band = band.grade;
  letter.textContent = band.grade;
  miniLetter.textContent = band.grade;
  setBilingual(label, band.en, band.km);

  const passed = band.grade !== "F";
  status.hidden = false;
  status.dataset.passed = String(passed);
  setBilingual(status, passed ? "Pass" : "Fail", passed ? "ជាប់" : "ធ្លាក់");

  const index = gradeBands.indexOf(band);
  const next = index > 0 ? gradeBands[index - 1] : null;
  if (!next) {
    setBilingual(nextOut, "That's the top grade. Keep it up!", "នេះជានិទ្ទេសខ្ពស់បំផុត។ បន្តខិតខំ!");
  } else {
    const needed = both(bandMinimum(next, coreTotal) - total);
    if (band.grade === "F")
      setBilingual(
        nextOut,
        `${needed.en} more points to pass with an E.`,
        `ត្រូវការពិន្ទុ ${needed.km} ទៀត ដើម្បីជាប់និទ្ទេស E។`,
      );
    else
      setBilingual(
        nextOut,
        `${needed.en} more points for ${next.grade === "A" || next.grade === "E" ? "an" : "a"} ${next.grade}.`,
        `ត្រូវការពិន្ទុ ${needed.km} ទៀត ដើម្បីបាននិទ្ទេស ${next.grade}។`,
      );
  }

  // One polite summary, after typing pauses, instead of announcing every keystroke.
  window.clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    const totalText = both(total);
    setBilingual(
      announce,
      `Estimated grade ${band.grade}, ${band.en}. Total ${totalText.en} of ${coreTotal}.`,
      `និទ្ទេសប៉ាន់ស្មាន ${band.grade} (${band.km})។ ពិន្ទុសរុប ${totalText.km} លើ ${khmerDigits(coreTotal)}។`,
    );
  }, 900);
}

// --- Persistence (this browser only) -----------------------------------------

function save(): void {
  const state: SavedState = { track: selectedTrack(), scores: {} };
  scoreInputs.forEach((input) => {
    if (input.value !== "") state.scores[input.id] = input.value;
  });
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {}
}

function restore(): void {
  let state: Partial<SavedState> | null = null;
  try {
    state = JSON.parse(localStorage.getItem(storageKey) ?? "null");
  } catch {}
  if (!state || typeof state !== "object") return;

  const radio = form.querySelector<HTMLInputElement>(`input[name="track"][value="${state.track}"]`);
  if (radio) radio.checked = true;
  scoreInputs.forEach((input) => {
    const value = state?.scores?.[input.id];
    if (typeof value === "string") input.value = value;
  });
}

// --- Events ------------------------------------------------------------------

form.addEventListener("submit", (event) => event.preventDefault());

form.addEventListener("input", (event) => {
  // Dragging a slider writes its value into the subject's number box.
  if (event.target instanceof HTMLInputElement && event.target.dataset.sliderFor) {
    const box = document.getElementById(event.target.dataset.sliderFor);
    if (box instanceof HTMLInputElement) {
      box.value = event.target.value;
      syncInvalid(box);
    }
  }
  if (event.target instanceof HTMLInputElement && event.target.dataset.subject && event.target.getAttribute("aria-invalid") === "true")
    syncInvalid(event.target);
  render();
  save();
});

form.addEventListener("change", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.dataset.subject) syncInvalid(event.target);
  render();
  save();
});

form.addEventListener("focusout", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.dataset.subject) syncInvalid(event.target);
});

form.addEventListener("reset", () => {
  // Clearing scores shouldn't switch the reader's track back to the default.
  const track = selectedTrack();
  // Field values clear after the reset event, so read them on the next task.
  window.setTimeout(() => {
    const radio = form.querySelector<HTMLInputElement>(`input[name="track"][value="${track}"]`);
    if (radio) radio.checked = true;
    scoreInputs.forEach(syncInvalid);
    render();
    save();
  });
});

// Slider value text is an attribute, so rebuild it when the reader switches language.
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});

restore();
render();
