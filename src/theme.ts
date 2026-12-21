const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>(".theme-toggle")!;
const color = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const system = matchMedia("(prefers-color-scheme: dark)");

function applyTheme() {
  const dark = root.dataset.preference
    ? root.dataset.preference === "dark"
    : system.matches;
  root.dataset.theme = dark ? "dark" : "light";
  color.content = dark ? "#1d1815" : "#f2f1ee";
  toggle.title = dark ? "Ativar modo claro" : "Ativar modo escuro";
  toggle.setAttribute("aria-label", toggle.title);
}

toggle.onclick = () => {
  root.dataset.preference = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme();
  try {
    localStorage.setItem("sts-theme", root.dataset.preference);
  } catch {
    // A escolha continua válida nesta página mesmo sem persistência.
  }
};
system.addEventListener("change", applyTheme);
applyTheme();
toggle.hidden = false;
