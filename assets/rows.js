/* Keeps the row you click on /approach or /ai-implementation where it is on the screen. Opening a row closes the one above it, and without
   this the page would jump by the height of the text that closed. Collects nothing. The rows work without it. */
for (const title of document.querySelectorAll(".principles summary")) {
  title.addEventListener("click", () => {
    const before = title.getBoundingClientRect().top;
    // Measure the row itself, because an open row's title sticks to the top of the screen.
    requestAnimationFrame(() => scrollBy(0, title.parentElement.getBoundingClientRect().top - before));
  });
}
