const links = [...document.querySelectorAll<HTMLAnchorElement>(".prints a")];
const viewer = document.querySelector<HTMLDialogElement>(".viewer");

if (viewer && typeof viewer.showModal === "function" && links.length) {
  const slide = viewer.querySelector<HTMLElement>(".slide")!;
  const caption = viewer.querySelector(".controls span")!;
  const [prev, next] = viewer.querySelectorAll<HTMLButtonElement>(".controls button");
  let current = 0;

  function show(index: number) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const image = new Image();
    image.alt = link.querySelector("img")!.alt;
    image.src = link.href;
    slide.replaceChildren(image);
    caption.textContent = `${current + 1} / ${links.length} · ${link.textContent!.trim()}`;
  }

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      link.focus({ preventScroll: true });
      viewer.showModal();
      show(index);
    });
  });
  viewer.querySelector("[data-close]")!.addEventListener("click", () => viewer.close());
  prev.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  let start: Touch | undefined;
  slide.ontouchstart = ({ touches }) => {
    start = touches.length === 1 ? touches[0] : undefined;
  };
  slide.ontouchend = ({ changedTouches }) => {
    if (!start) return;
    const dx = changedTouches[0].clientX - start.clientX;
    const dy = changedTouches[0].clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5))
      show(current + (dx < 0 ? 1 : -1));
  };
}
