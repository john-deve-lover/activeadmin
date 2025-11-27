import Rails from '@rails/ujs';

const THEME_KEY = "theme";
const darkModeMedia = window.matchMedia('(prefers-color-scheme: dark)');

const setTheme = () => {
  const theme = localStorage.getItem(THEME_KEY) || (darkModeMedia.matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-bs-theme', theme);
  const icon = document.querySelector('.dark-mode-toggle i');
  if (icon) {
    icon.classList.toggle('bi-moon-fill', theme === 'light');
    icon.classList.toggle('bi-sun-fill', theme === 'dark');
  }
}

// Detect when user changes their system level preference to set theme.
darkModeMedia.addEventListener("change", setTheme);

// When the page loads, set theme. By default, uses the system preference.
document.addEventListener("DOMContentLoaded", setTheme);

// If user deletes the Local Storage key, then re-apply theme.
window.addEventListener("storage", (event) => {
  if (event.key === THEME_KEY) {
    setTheme()
  }
});

const toggleTheme = () => {
  if (localStorage.getItem(THEME_KEY) === 'dark' || (!(THEME_KEY in localStorage) && darkModeMedia.matches)) {
    localStorage.setItem(THEME_KEY, 'light');
  } else {
    localStorage.setItem(THEME_KEY, 'dark');
  }
  setTheme();
};

Rails.delegate(document, ".dark-mode-toggle", "click", toggleTheme);
