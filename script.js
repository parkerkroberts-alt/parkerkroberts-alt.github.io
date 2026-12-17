const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector("#contact-form");
if (form) {
  const status = document.querySelector(".form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(form).get("name").trim();
    status.textContent = `Thanks, ${name}. Your message is ready for contact setup.`;
    form.reset();
  });
}

const accessibilityTrigger = document.querySelector("#accessibility-trigger");
const accessibilityPanel = document.querySelector("#accessibility-panel");
const preferencesKey = "parker-portfolio-accessibility";
const defaultPreferences = { theme: "light", font: "sans" };

function readPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem(preferencesKey) || "{}");
    return {
      theme: stored.theme === "dark" ? "dark" : defaultPreferences.theme,
      font: ["serif", "dyslexia"].includes(stored.font) ? stored.font : defaultPreferences.font,
    };
  } catch {
    return { ...defaultPreferences };
  }
}

function applyPreferences(preferences) {
  document.documentElement.dataset.theme = preferences.theme;
  document.body.dataset.font = preferences.font;

  for (const [name, value] of Object.entries(preferences)) {
    const input = document.querySelector(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  }
}

let preferences = readPreferences();
applyPreferences(preferences);

function savePreference(name, value) {
  preferences = { ...preferences, [name]: value };
  applyPreferences(preferences);
  try {
    localStorage.setItem(preferencesKey, JSON.stringify(preferences));
  } catch {
    // Preferences still apply for the current page when storage is unavailable.
  }
}

if (accessibilityTrigger && accessibilityPanel) {
  const closeButton = accessibilityPanel.querySelector(".accessibility-close");

  function setPanelOpen(isOpen) {
    accessibilityTrigger.setAttribute("aria-expanded", String(isOpen));
    accessibilityPanel.hidden = !isOpen;
    if (isOpen) closeButton.focus();
    else accessibilityTrigger.focus();
  }

  accessibilityTrigger.addEventListener("click", () => {
    setPanelOpen(accessibilityPanel.hidden);
  });

  closeButton.addEventListener("click", () => setPanelOpen(false));

  accessibilityPanel.addEventListener("change", (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.type === "radio") {
      savePreference(input.name, input.value);
    }
  });

  accessibilityPanel.querySelector(".accessibility-reset").addEventListener("click", () => {
    preferences = { ...defaultPreferences };
    applyPreferences(preferences);
    try {
      localStorage.removeItem(preferencesKey);
    } catch {
      // Defaults still apply for the current page when storage is unavailable.
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accessibilityPanel.hidden) setPanelOpen(false);
  });
}
