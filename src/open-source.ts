// The page works without this file: every square is already a link. This names the square under the pointer.
const wall = document.querySelector<HTMLElement>(".wall")!, caption = document.querySelector<HTMLElement>(".wall-caption")!;
const rest = caption.textContent!;
const label = (e: Event) => {
  const a = (e.target as Element).closest<HTMLElement>("a");
  if (a) caption.textContent = a.getAttribute("aria-label");
};
wall.addEventListener("pointerover", label);
wall.addEventListener("focusin", label);
wall.addEventListener("pointerleave", () => (caption.textContent = rest));
wall.addEventListener("focusout", () => (caption.textContent = rest));
export {};
